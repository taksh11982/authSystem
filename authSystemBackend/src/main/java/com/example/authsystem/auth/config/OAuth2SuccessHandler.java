package com.example.authsystem.auth.config;

import com.example.authsystem.auth.entities.Provider;
import com.example.authsystem.auth.entities.RefreshToken;
import com.example.authsystem.auth.entities.User;
import com.example.authsystem.auth.repo.RefreshTokenRepo;
import com.example.authsystem.auth.repo.UserRepo;
import com.example.authsystem.auth.serviceImpl.CookieService;
import com.example.authsystem.auth.serviceImpl.JwtService;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.client.authentication.OAuth2AuthenticationToken;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.UUID;

@Component
@RequiredArgsConstructor
public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {
    private final Logger logger = LogManager.getLogger(OAuth2SuccessHandler.class);
    private final UserRepo userRepo;
    private final JwtService jwtService;
    private final CookieService cookieService;
    private final RefreshTokenRepo refreshTokenRepo;
    @Value("${app.auth.frontend.success-redirect}")
    String redirectSuccessUrl;
    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        OAuth2User OAuth2User = (OAuth2User) authentication.getPrincipal();
        //identify user
        String registrationId = "unknown";
        if(authentication instanceof OAuth2AuthenticationToken token){
            registrationId = token.getAuthorizedClientRegistrationId();
        }
        logger.info("Authentication Success: " + registrationId);
        logger.info("user"+OAuth2User.getAttributes().toString());
        User user;
       // User user;

        switch (registrationId) {

            case "google":

                String googleId = OAuth2User.getAttributes().getOrDefault("sub", "").toString();
                String email = OAuth2User.getAttributes().getOrDefault("email", "").toString();
                String name = OAuth2User.getAttributes().getOrDefault("name", "").toString();
                String picture = OAuth2User.getAttributes().getOrDefault("picture", "").toString();

                user = userRepo.findByEmail(email).orElseGet(() -> {
                    logger.info("New user, saving to database");

                    User newUser = User.builder()
                            .email(email)
                            .name(name)
                            .provider(Provider.GOOGLE)
                            .enable(true)
                            .providerId(googleId)
                            .image(picture)
                            .build();

                    return userRepo.save(newUser);
                });
                break;
            case "github":
                String githubId = OAuth2User.getAttributes().getOrDefault("id", "").toString();
                String username = OAuth2User.getAttributes().getOrDefault("login", "").toString();
                String email1=(String) OAuth2User.getAttributes().get("email");
                if(email1==null){
                    email1=username+"@github.com";
                }
                String avatar = OAuth2User.getAttributes().getOrDefault("avatar_url", "").toString();
                User newUser = User.builder()
                        .email(email1)
                        .name(username)
                        .provider(Provider.GITHUB)
                        .enable(true)
                        .image(avatar)
                        .providerId(githubId)
                        .build();
                user = userRepo.findByEmail(email1).orElseGet(()->userRepo.save(newUser));
            break;
            default:
                throw new RuntimeException("invalid registration id");
        }


        logger.info("Authentication Success");
        logger.info(authentication.toString());
        //response.getWriter().write("Login Success");
        //username
        //email
        //create new user
        //jwt token and redirect to frontend
        //i will create refresh token
        String jti=UUID.randomUUID().toString();
        RefreshToken refreshTokenOb = RefreshToken.builder().jti(jti)
                .user(user).revoked(false)
                .createdAt(Instant.now())
                .expiresAt(Instant.now().plusSeconds(jwtService.getRefreshTtlSeconds()))
                .build();
        refreshTokenRepo.save(refreshTokenOb);
        String acessToken = jwtService.generateAcessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user, refreshTokenOb.getJti());
        cookieService.attachRefreshCookie(response,refreshToken,(int)jwtService.getRefreshTtlSeconds());
        response.sendRedirect(redirectSuccessUrl);
    }
}
