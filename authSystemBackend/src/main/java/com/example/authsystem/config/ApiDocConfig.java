package com.example.authsystem.config;

import io.swagger.v3.oas.annotations.OpenAPIDefinition;
import io.swagger.v3.oas.annotations.enums.SecuritySchemeType;
import io.swagger.v3.oas.annotations.info.Contact;
import io.swagger.v3.oas.annotations.info.Info;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.security.SecurityScheme;
import org.springframework.context.annotation.Configuration;

@Configuration
@OpenAPIDefinition(
        info =@Info(
                title = "auth application build by taksh lade",
                description = "generic auth microservice can be used by any application",
                contact = @Contact(
                        name = "taksh lade",
                        url = "https://google.com",
                        email = "takshlade982@gmail.com"
                ),
                version = "1.0",
                summary = "this summary will be generated later by ai"
        ) ,
        security = {
                @SecurityRequirement(
                        name = "bearerAuth"
                )
        }
)
@SecurityScheme(
        name = "bearerAuth",
        type = SecuritySchemeType.HTTP,
        scheme = "bearer",//indicates authorization bearer
        bearerFormat = "JWT"

)
public class ApiDocConfig {

}
