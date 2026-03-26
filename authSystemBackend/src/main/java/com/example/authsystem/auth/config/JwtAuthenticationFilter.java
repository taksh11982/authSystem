package com.example.authsystem.auth.config;

import com.example.authsystem.auth.helper.UserHelper;
import com.example.authsystem.auth.repo.UserRepo;
import com.example.authsystem.auth.serviceImpl.JwtService;

import io.jsonwebtoken.*;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    private final JwtService jwtService;
    private final UserRepo  userRepo;
    private Logger logger = LogManager.getLogger(this.getClass());
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        String header= request.getHeader("Authorization");
        logger.info("Authorization header: " + header);
        if (header != null && header.startsWith("Bearer ")) {
            //token extract and validate than auth than set in security context
            String token= header.substring(7);
            try{
                if(!jwtService.isAccessToken(token)){
                    //message pass
                    filterChain.doFilter(request,response);
                    return;
                }
                Jws<Claims> parse = jwtService.parse(token);

                Claims payload = parse.getPayload();
                //check for token
                String userId = payload.getSubject();
                UUID userUuid= UserHelper.parseUUID(userId);
                userRepo.findById(userUuid).ifPresent(user -> {
                    if(!user.isEnable()){
                        try {
                            filterChain.doFilter(request,response);
                        } catch (IOException e) {
                            throw new RuntimeException(e);
                        } catch (ServletException e) {
                            throw new RuntimeException(e);
                        }
                        return;
                    }
                    //user found
                    if(user.isEnable()){
                        List<GrantedAuthority> authorities = user.getRoles()==null?List.of():user.getRoles()
                                .stream().map(role -> new SimpleGrantedAuthority(role.getName())).collect(Collectors.toList());
                        UsernamePasswordAuthenticationToken authentication = new UsernamePasswordAuthenticationToken(user.getEmail(),
                                null,
                                authorities);
                        authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));
                        if(SecurityContextHolder.getContext().getAuthentication()==null)
                            SecurityContextHolder.getContext().setAuthentication(authentication);
                    }

                });
            } catch (ExpiredJwtException e){
                request.setAttribute("error", "token expired");
                //e.printStackTrace();
            }catch (JwtException e){
                request.setAttribute("error", "token invalid");
                //e.printStackTrace();
            } catch (Exception e){
                request.setAttribute("error", "unknown error");
                    //e.printStackTrace();
            }
        }
        filterChain.doFilter(request,response);
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        String path = request.getRequestURI();
        logger.info("Checking filter skip for path: " + path);
        // Skip JWT filter for OAuth2 and auth endpoints
        if (path.contains("/oauth2") ||
                path.contains("/login/oauth2") ||
                path.contains("/api/v1/auth") ||
                path.contains("/favicon.ico") ||
                path.contains("/error")) {

            logger.info("Skipping JWT filter for path: " + path);
            return true;
        }
        return false;
    }
}
