package com.example.authsystem.auth.serviceImpl;

import com.example.authsystem.auth.config.AppConstant;
import com.example.authsystem.auth.entities.Role;
import com.example.authsystem.auth.payload.UserDto;
import com.example.authsystem.auth.repo.RoleRepo;
import com.example.authsystem.auth.services.AuthService;
import com.example.authsystem.auth.services.UserService;

import lombok.AllArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@AllArgsConstructor
@Service
public class AuthServiceImpl implements AuthService {
    private final UserService userService;
    private final PasswordEncoder passwordEncoder;

    @Override
    public UserDto registerUser(UserDto user) {
        //verify email,password etc...
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userService.createUser(user);
    }
}
