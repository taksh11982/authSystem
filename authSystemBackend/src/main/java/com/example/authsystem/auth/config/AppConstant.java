package com.example.authsystem.auth.config;

public class AppConstant {
    public static final String[] AUTH_PUBLIC_URLS={
            "/v3/api-docs/**","/swagger-ui/**","/swagger-ui.html",
            "api/v1/auth/**"

    };

    public static final String[] AUTH_ADMIN_URLS={"/api/v1/admin/**"};
    public static final String[] AUTH_GUEST_URLS={"HttpMethod.GET","/api/v1/guests/**"};
    public static final String   ROLE_ADMIN="ADMIN";
    public static final String   ROLE_GUEST="GUEST";
}
