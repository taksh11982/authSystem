package com.example.authsystem.auth.controller;

import com.example.authsystem.auth.entities.RefreshToken;
import com.example.authsystem.auth.entities.User;
import com.example.authsystem.auth.payload.LoginRequest;
import com.example.authsystem.auth.payload.RefreshTokenRequest;
import com.example.authsystem.auth.payload.TokenResponse;
import com.example.authsystem.auth.payload.UserDto;
import com.example.authsystem.auth.repo.RefreshTokenRepo;
import com.example.authsystem.auth.repo.UserRepo;
import com.example.authsystem.auth.serviceImpl.CookieService;
import com.example.authsystem.auth.serviceImpl.JwtService;
import com.example.authsystem.auth.services.AuthService;

import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.AllArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.DisabledException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.util.Arrays;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("api/v1/auth")
@AllArgsConstructor
public class AuthController {
    private final AuthService authService;
    private final AuthenticationManager authenticationManager;
    private final UserRepo userRepo;
    private final JwtService  jwtService;
    private final ModelMapper mapper;
    private final RefreshTokenRepo refreshTokenRepo;
    private final CookieService  cookieService;
    @PostMapping("/login")
    public ResponseEntity<TokenResponse> login(@RequestBody LoginRequest loginRequest, HttpServletResponse response) {
        //authenticate
        Authentication authenticate = authenticate(loginRequest);
        User user = userRepo.findByEmail(loginRequest.email()).orElseThrow(() -> new BadCredentialsException("Invalid email or password"));
        if(!user.isEnable()){
            throw new DisabledException("user is disabled");
        }
        String jti= UUID.randomUUID().toString();
        var refreshTokenOb= RefreshToken.builder()
                .jti(jti)
                .user(user)
                .createdAt(Instant.now())
                .revoked(false)
                .expiresAt(Instant.now().plusSeconds(jwtService.getRefreshTtlSeconds()))
                .build();
        refreshTokenRepo.save(refreshTokenOb);

        String acessToken = jwtService.generateAcessToken(user);
        String refreshToken= jwtService.generateRefreshToken(user,refreshTokenOb.getJti());
        cookieService.attachRefreshCookie(response, refreshToken,(int)jwtService.getRefreshTtlSeconds() );
        cookieService.addNoStoreHeader(response);
        TokenResponse response1 = TokenResponse.of(acessToken, refreshToken, jwtService.getAccessTtlSeconds(), mapper.map(user, UserDto.class));
        return ResponseEntity.ok(response1);
    }

    private Authentication authenticate(LoginRequest loginRequest) {
        try {
          return  authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(loginRequest.email(), loginRequest.password()));
        } catch (Exception e) {
            throw new BadCredentialsException("Invalid email or password");
        }
    }
    //access and refresh token renew karne ke liye api
    @PostMapping("/refresh")
    public ResponseEntity<TokenResponse> refreshToken(
           @RequestBody(required = false) RefreshTokenRequest body,
           HttpServletResponse response,
           HttpServletRequest request
    ) {
        String refreshToken= readRefreshTokenFromRequest(body,request)
                .orElseThrow(() -> new BadCredentialsException("refresh token required"));
        if(!jwtService.isRefreshToken(refreshToken)){
            throw new BadCredentialsException("Invalid refresh token");
        }
        String jti = jwtService.getJti(refreshToken);
        UUID userId = jwtService.getUserId(refreshToken);
        RefreshToken storedRefreshToken = refreshTokenRepo.findByJti(jti).orElseThrow(() -> new BadCredentialsException("Invalid refresh token"));
        if(storedRefreshToken.isRevoked()){
            throw new BadCredentialsException("refresh token is revoked");
        }
        if(storedRefreshToken.getExpiresAt().isBefore(Instant.now())){
            throw new BadCredentialsException("refresh token is expired");
        }
        if(!storedRefreshToken.getUser().getId().equals(userId)){
            throw new BadCredentialsException("token subject mismatch");
        }
        //rotate refreshToken;
        storedRefreshToken.setRevoked(true);
        String newJti = UUID.randomUUID().toString();
        storedRefreshToken.setReplacedByToken(newJti);
        refreshTokenRepo.save(storedRefreshToken);
        User user=storedRefreshToken.getUser();
        var newRefreshTokenOb =  RefreshToken.builder()
                .jti(newJti)
                .user(user)
                .createdAt(Instant.now())
                .expiresAt(Instant.now().plusSeconds(jwtService.getRefreshTtlSeconds()))
                .revoked(false)
                .build();
        refreshTokenRepo.save(newRefreshTokenOb);
        String newaccessToken = jwtService.generateAcessToken(user);
        String newRefreshToken= jwtService.generateRefreshToken(user,newRefreshTokenOb.getJti());
        cookieService.attachRefreshCookie(response, newRefreshToken,(int)jwtService.getRefreshTtlSeconds());
        cookieService.addNoStoreHeader(response);
        return ResponseEntity.ok(TokenResponse.of(newaccessToken,newRefreshToken,jwtService.getAccessTtlSeconds(), mapper.map(user, UserDto.class)));
    }
    @PostMapping("/logout")
    public ResponseEntity<Void> logout(HttpServletResponse response, HttpServletRequest request) {
        readRefreshTokenFromRequest(null, request).ifPresent(token -> {
            try {
                if (jwtService.isRefreshToken(token)) {
                    String jti = jwtService.getJti(token);
                    refreshTokenRepo.findByJti(token).ifPresent(token1 -> {
                        token1.setRevoked(true);
                        refreshTokenRepo.save(token1);
                    });
                }
            } catch (Exception e) {

            }
        });
        cookieService.clearRefreshCookie(response);
        cookieService.addNoStoreHeader(response);
        SecurityContextHolder.clearContext();
        return ResponseEntity.status(HttpStatus.NO_CONTENT ).build();
    }

    private Optional<String> readRefreshTokenFromRequest(RefreshTokenRequest body, HttpServletRequest request) {
        //prefer reading refreshtoken from cookie
        if (request.getCookies() != null) {
            Optional<String> first = Arrays.stream(request.getCookies())
                    .filter(cookie -> cookieService.getRefreshTokenCookieName().equals(cookie.getName())) // change name as needed
                    .map(cookie -> cookie.getValue())
                    .filter(v -> !v.isBlank())
                    .findFirst();
            if (first.isPresent()) {
                return first;
            }
        }
        if(body!=null && body.refreshToken()!=null && !body.refreshToken().isBlank()){
            return Optional.of(body.refreshToken());
        }
        //custom header
        String header = request.getHeader("X-Refresh-Token");
        if(header!=null && !header.isBlank()){
            return Optional.of(header.trim());
        }
        //authorization = Bearer<Token>
        String header1 = request.getHeader(HttpHeaders.AUTHORIZATION);
        if(header1!=null && header1.regionMatches(true,0,"Bearer", 0, 7)){
            String trim = header1.substring(7).trim();
            if(!trim.isEmpty()){
                try{
                    if(jwtService.isRefreshToken(trim)){
                        return Optional.of(trim);
                    }
                } catch (Exception e) {
                    throw new RuntimeException(e);
                }
            }
        }
        return Optional.empty();

    }

    @PostMapping("/register")
    public ResponseEntity<UserDto> registerUser(@RequestBody UserDto user) {
        return ResponseEntity.status(HttpStatus.CREATED).body(authService.registerUser(user));
    }
}
