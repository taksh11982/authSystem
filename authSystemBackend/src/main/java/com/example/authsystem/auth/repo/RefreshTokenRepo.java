package com.example.authsystem.auth.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.authsystem.auth.entities.RefreshToken;

import java.util.Optional;
import java.util.UUID;

public interface RefreshTokenRepo extends JpaRepository<RefreshToken, UUID> {
    Optional<RefreshToken> findByJti(String jti);
}
