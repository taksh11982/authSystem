package com.example.authsystem.auth.serviceImpl;

import com.example.authsystem.auth.entities.User;
import com.example.authsystem.auth.repo.UserRepo;
import com.example.authsystem.exceptions.ResourceNotFoundException;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CustomUserDetailService implements UserDetailsService {
    private final UserRepo userRepo;
    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        return userRepo.findByEmail(username)
                .orElseThrow(()->new ResourceNotFoundException("Invalid email or password"));
    }
}
