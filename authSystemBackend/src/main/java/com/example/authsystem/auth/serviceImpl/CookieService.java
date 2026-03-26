package com.example.authsystem.auth.serviceImpl;

import jakarta.servlet.http.HttpServletResponse;
import lombok.Getter;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.stereotype.Service;

@Service
@Getter
public class CookieService {
    private final String refreshTokenCookieName;
    private final boolean cookieHttpOnly;
    private final boolean cookieSecure;
    private final String cookieDomain;
    private final String cookieSameSite;
    private final Logger  logger= LogManager.getLogger(CookieService.class);
    public CookieService(@Value("${security.jwt.JWT_REFRESH_COOKIE_NAME}") String refreshTokenCookieName,
                         @Value("${security.jwt.JWT_COOKIE_HTTP_ONLY}") boolean cookieHttpOnly,
                         @Value("${security.jwt.JWT_COOKIE_SECURE}") boolean cookieSecure,
                         @Value("${security.jwt.JWT_COOKIE_DOMAIN}") String cookieDomain,
                         @Value("${security.jwt.JWT_COOKIE_SAME_SITE}") String cookieSameSite) {
        this.refreshTokenCookieName = refreshTokenCookieName;
        this.cookieHttpOnly = cookieHttpOnly;
        this.cookieSecure = cookieSecure;
        this.cookieDomain = cookieDomain;
        this.cookieSameSite = cookieSameSite;
    }
    //create method to attach cookie to response
    public void attachRefreshCookie(HttpServletResponse response,String value,int maxAge) {
        logger.info("attach refresh cookie");
        ResponseCookie.ResponseCookieBuilder build = ResponseCookie.from(refreshTokenCookieName, value)
                .httpOnly(cookieHttpOnly)
                .secure(cookieSecure)
                .sameSite(cookieSameSite)
                .path("/")
                .maxAge(maxAge);
        if(cookieDomain != null && !cookieDomain.isBlank()) {
            build.domain(cookieDomain);
        }
        ResponseCookie cookie = build.build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }
    public void clearRefreshCookie(HttpServletResponse response) {
        ResponseCookie.ResponseCookieBuilder build = ResponseCookie.from(refreshTokenCookieName, "")
                .maxAge(0)
                .path("/")
                .sameSite(cookieSameSite)
                .httpOnly(cookieHttpOnly)
                .secure(cookieSecure);
        if(cookieDomain != null && !cookieDomain.isBlank()) {
            build.domain(cookieDomain);
        }
        ResponseCookie cookie = build.build();
        response.addHeader(HttpHeaders.SET_COOKIE, cookie.toString());
    }
    public void addNoStoreHeader(HttpServletResponse response) {
        response.addHeader(HttpHeaders.CACHE_CONTROL, "no-store");
        response.addHeader(HttpHeaders.PRAGMA, "no-cache");
    }

}
