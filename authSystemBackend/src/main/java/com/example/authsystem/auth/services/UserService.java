package com.example.authsystem.auth.services;

import com.example.authsystem.auth.entities.User;
import com.example.authsystem.auth.payload.UserDto;

public interface UserService {
    UserDto createUser(UserDto user);
    UserDto updateUser(UserDto user);
    UserDto getUserByEmail(String email);
    Iterable<UserDto> getAllUsers();
    void deleteUser(String userId);
    UserDto findById(String uuid);
    UserDto updateUser(UserDto user,String uuid);
}
