package com.example.authsystem.auth.controller;

import com.example.authsystem.auth.payload.UserDto;
import com.example.authsystem.auth.services.UserService;

import lombok.AllArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("api/v1/users")
@AllArgsConstructor
public class UserController {
    private final UserService userService;
    @PostMapping
    public ResponseEntity<UserDto> createUser(@RequestBody UserDto userDto) {
        return  ResponseEntity.status(HttpStatus.CREATED).body(userService.createUser(userDto));
    }
    @GetMapping
    public ResponseEntity<Iterable<UserDto>> getAllUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }
    @GetMapping("/email/{email}")
    public ResponseEntity<UserDto> getUserByEmail(@PathVariable String email) {
        return ResponseEntity.ok(userService.getUserByEmail(email));
    }
    //delete and update user
    @DeleteMapping("/{user_id}")
    public void deleteUser(@PathVariable("user_id") String userId) {
        userService.deleteUser(userId);
    }
    //update user
    @PutMapping("/{user_id}")
    public ResponseEntity<UserDto> updateUser(@RequestBody UserDto userDto,@PathVariable("user_id") String userId) {
        return ResponseEntity.ok(userService.updateUser(userDto,userId));
    }
    @PreAuthorize("hasRole('Appconstant.ROLE_ADMIN')")
    @GetMapping("/{user_id}")
    public ResponseEntity<UserDto> getUserById(@PathVariable("user_id") String userId) {
        return ResponseEntity.ok(userService.findById(userId));
    }
}
