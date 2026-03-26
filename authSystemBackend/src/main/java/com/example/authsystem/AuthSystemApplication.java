package com.example.authsystem;

import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.example.authsystem.auth.config.AppConstant;
import com.example.authsystem.auth.entities.Role;
import com.example.authsystem.auth.repo.RoleRepo;

@SpringBootApplication
public class AuthSystemApplication implements CommandLineRunner {
    @Autowired
    private RoleRepo roleRepo;
    public static void main(String[] args) {
        SpringApplication.run(AuthSystemApplication.class, args);
    }
    @Override
    public void run(String... args) throws Exception {
        // TODO Auto-generated method stub
        // throw new UnsupportedOperationException("Unimplemented method 'run'");
        roleRepo.findByName("ROLE_" + AppConstant.ROLE_ADMIN).ifPresentOrElse(
            role -> {
                System.out.println("Admin role already exists"+ role.getName());
            },
            () -> {
                Role role = new Role();
                role.setName("ROLE_" + AppConstant.ROLE_ADMIN);
                role.setId(UUID.randomUUID());
                roleRepo.save(role);
            }
        );
        roleRepo.findByName("ROLE_" + AppConstant.ROLE_GUEST).ifPresentOrElse(
            role -> {
                System.out.println("Guest role already exists"+role.getName());
            },
            () -> {
                Role role = new Role();
                role.setName("ROLE_" + AppConstant.ROLE_GUEST);
                role.setId(UUID.randomUUID());
                roleRepo.save(role);
            }
        );
    }
    //roles
        
}
 