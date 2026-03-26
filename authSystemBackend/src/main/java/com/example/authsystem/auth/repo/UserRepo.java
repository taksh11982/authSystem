package com.example.authsystem.auth.repo;

import org.springframework.data.repository.CrudRepository;

import com.example.authsystem.auth.entities.User;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserRepo extends CrudRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    boolean existsByEmail(String email);
    List<User> findAll();
}
