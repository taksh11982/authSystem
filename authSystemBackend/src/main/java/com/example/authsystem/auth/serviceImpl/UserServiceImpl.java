package com.example.authsystem.auth.serviceImpl;

import com.example.authsystem.auth.config.AppConstant;
import com.example.authsystem.auth.entities.Provider;
import com.example.authsystem.auth.entities.Role;
import com.example.authsystem.auth.entities.User;
import com.example.authsystem.auth.helper.UserHelper;
import com.example.authsystem.auth.payload.UserDto;
import com.example.authsystem.auth.repo.RoleRepo;
import com.example.authsystem.auth.repo.UserRepo;
import com.example.authsystem.auth.services.UserService;
import com.example.authsystem.exceptions.ResourceNotFoundException;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {
    private final UserRepo userRepo;
    private final ModelMapper modelMapper;
    private final RoleRepo roleRepo;
    @Override
    @Transactional
    public UserDto createUser(UserDto user) {
        if(user.getEmail() == null || user.getEmail().isBlank()){
            throw new IllegalArgumentException("Email is required");
        }
        if(userRepo.existsByEmail(user.getEmail())){
            throw new IllegalArgumentException("User already exists");
        }
        //extra checks
        User user1 = modelMapper.map(user, User.class);
        user1.setProvider(user.getProvider()!=null?user.getProvider(): Provider.LOCAL);
        //asign role to new user for authorization todo
        Role role = roleRepo.findByName("ROLE_" +AppConstant.ROLE_GUEST).orElse(null);
        user1.getRoles().add(role);
        User save = userRepo.save(user1);
        return modelMapper.map(save, UserDto.class);
    }

    @Override
    public UserDto updateUser(UserDto user) {
        return null;
    }

    @Override
    public UserDto getUserByEmail(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("user not found with email"));
        return modelMapper.map(user, UserDto.class);
    }

    @Override
    @Transactional
    public Iterable<UserDto> getAllUsers() {
        return userRepo.findAll()
                .stream()
                .map(user -> {
                    UserDto dto = modelMapper.map(user, UserDto.class);
                    return dto;
                })
                .collect(Collectors.toList());
    }

    @Override
    public void deleteUser(String userId) {
        UUID uuid = UserHelper.parseUUID(userId);
        User user = userRepo.findById(uuid)
                .orElseThrow(() -> new ResourceNotFoundException("user not found with id: " + uuid));
        userRepo.delete(user);
    }

    @Override
    public UserDto findById(String uuid) {
        User user = userRepo.findById(UserHelper.parseUUID(uuid))
                .orElseThrow(() -> new ResourceNotFoundException("user not found with id: " + uuid));
        return modelMapper.map(user, UserDto.class);
    }

    @Override
    public UserDto updateUser(UserDto user, String uuid) {
        UUID uuid1 = UserHelper.parseUUID(uuid);
        User existingUser = userRepo
                .findById(uuid1)
                .orElseThrow(() -> new ResourceNotFoundException("user not found with id: " + uuid));
        //you cannot change email id it is unique
        if(user.getName()!=null) existingUser.setName(user.getName());
        if(user.getPassword()!=null) existingUser.setPassword(user.getPassword());
        if(user.getProvider()!=null) existingUser.setProvider(user.getProvider());
        existingUser.setEnable(user.isEnable());
        existingUser.setUpdatedAt(Instant.now());
        //todo: we have to hash the password
        if(user.getPassword()!=null) existingUser.setPassword(user.getPassword());
        User save = userRepo.save(existingUser);
        return modelMapper.map(save, UserDto.class);
    }
}
