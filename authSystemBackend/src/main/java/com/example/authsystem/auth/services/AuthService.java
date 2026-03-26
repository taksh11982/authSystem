package com.example.authsystem.auth.services;

import com.example.authsystem.auth.payload.UserDto;

public interface AuthService {
    UserDto registerUser(UserDto user);
}
