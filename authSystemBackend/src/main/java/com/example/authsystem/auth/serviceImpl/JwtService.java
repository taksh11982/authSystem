package com.example.authsystem.auth.serviceImpl;

import com.example.authsystem.auth.entities.Role;
import com.example.authsystem.auth.entities.User;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import lombok.Getter;
import lombok.RequiredArgsConstructor;
import lombok.Setter;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
@Getter
@Setter
public class JwtService {
    private final SecretKey key;
    private final long accessTtlSeconds;
    private final long refreshTtlSeconds;
    private String issuer;

    public JwtService(@Value("${security.jwt.JWT_ACCESS_TTL_SECONDS}") long accessTtlSeconds,
                      @Value("${security.jwt.JWT_REFRESH_TTL_SECONDS}") long refreshTtlSeconds,
                      @Value("${security.jwt.JWT_ISSUER}") String issuer,
                      @Value("${security.jwt.JWT_SECRET}") String secret) {
        if(secret == null || secret.length()<64) {
            throw new IllegalArgumentException("Secret length must be greater than 64 characters");
        }
        this.key= Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        this.accessTtlSeconds = accessTtlSeconds;
        this.refreshTtlSeconds = refreshTtlSeconds;
        this.issuer = issuer;
    }
    //generateToken
    public String generateAcessToken(User user) {
        Instant now = Instant.now();
        List<String> roles= user.getRoles()==null?List.of():
                user.getRoles().stream().map(Role::getName).toList();
        return Jwts.builder()
                .id(UUID.randomUUID().toString())
                .subject(user.getId().toString())
                .issuer(issuer)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(accessTtlSeconds)))
                .claims(Map.of(
                        "email",user.getEmail(),
                        "roles", user.getRoles() == null ? List.of() : user.getRoles(),
                        "typ","access"
                        )
                )
                .signWith(key, SignatureAlgorithm.HS512)
                .compact();
    }
    //generateRefreshToken
    public String generateRefreshToken(User user,String jti){
        Instant now = Instant.now();
        return Jwts.builder()
                .id(jti)
                .subject(user.getId().toString())
                .issuer(issuer)
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(refreshTtlSeconds)))
                .claim("typ","refresh")
                .signWith(key,SignatureAlgorithm.HS512)
                .compact();
    }

    //parse
    public Jws<Claims> parse(String token){
        try {
            return Jwts.parser().verifyWith(key)
                    .build().parseSignedClaims(token);
        } catch (JwtException e) {
            throw e;
        }
    }
    public boolean isAccessToken(String token){
        Claims c=parse(token).getPayload();
        return "access".equals(c.get("typ"));
    }
    public boolean isRefreshToken(String token){
        Claims c=parse(token).getPayload();
        return "refresh".equals(c.get("typ"));
    }
    public UUID getUserId(String token){
        Claims c=parse(token).getPayload();
        return UUID.fromString(c.getSubject());
    }
    public String getJti(String token){
        return parse(token).getPayload().getId();
    }
    public List<String> getRoles(String token){
        Claims c=parse(token).getPayload();
        return List.of(c.get("roles").toString());
    }
    public String getEmail(String token){
        Claims c=parse(token).getPayload();
        return (String) c.get("email");
    }


}
