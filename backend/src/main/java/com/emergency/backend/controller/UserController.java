package com.emergency.backend.controller;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.emergency.backend.model.User;
import com.emergency.backend.repository.UserRepository;

@RestController
@RequestMapping("/users")
@CrossOrigin
public class UserController {

    @Autowired
    private UserRepository userRepository;

    // REGISTER REQUEST PAYLOAD DTO
    public static class RegisterRequest {
        public String username;
        public String password;
        public String role; // "USER" or "ADMIN"
        public String adminCode;
    }

    // LOGIN REQUEST PAYLOAD DTO
    public static class LoginRequest {
        public String username;
        public String password;
    }

    // PROFILE UPDATE PAYLOAD DTO
    public static class ProfileUpdateRequest {
        public String currentUsername;
        public String newUsername;
        public String newPassword;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest request) {
        if (request.username == null || request.username.trim().isEmpty() ||
            request.password == null || request.password.trim().isEmpty() ||
            request.role == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "All fields are required"));
        }

        // Check if user already exists
        if (userRepository.findByUsername(request.username).isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username already exists"));
        }

        // Validate admin registration code
        if ("ADMIN".equalsIgnoreCase(request.role)) {
            if (!"adminOnly".equals(request.adminCode)) {
                return ResponseEntity.badRequest().body(Map.of("message", "Invalid Admin registration code"));
            }
        }

        User user = new User();
        user.setUsername(request.username.trim());
        user.setPassword(request.password); // Plain text storage for simplicity
        user.setRole(request.role.toUpperCase());

        userRepository.save(user);

        return ResponseEntity.ok(Map.of("message", "Registration successful"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        if (request.username == null || request.password == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username and password required"));
        }

        Optional<User> userOpt = userRepository.findByUsername(request.username.trim());

        if (userOpt.isPresent()) {
            User user = userOpt.get();
            if (user.getPassword().equals(request.password)) {
                Map<String, String> response = new HashMap<>();
                response.put("message", "Login successful");
                response.put("role", user.getRole().toLowerCase());
                response.put("username", user.getUsername());
                return ResponseEntity.ok(response);
            }
        }

        return ResponseEntity.badRequest().body(Map.of("message", "Invalid username or password"));
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody ProfileUpdateRequest request) {
        if (request.currentUsername == null || request.newUsername == null || request.newUsername.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("message", "Username cannot be empty"));
        }

        Optional<User> userOpt = userRepository.findByUsername(request.currentUsername.trim());
        if (!userOpt.isPresent()) {
            return ResponseEntity.badRequest().body(Map.of("message", "User not found"));
        }

        User user = userOpt.get();

        // If changing username, check if new one is already taken
        if (!user.getUsername().equalsIgnoreCase(request.newUsername.trim())) {
            if (userRepository.findByUsername(request.newUsername.trim()).isPresent()) {
                return ResponseEntity.badRequest().body(Map.of("message", "New username is already taken"));
            }
            user.setUsername(request.newUsername.trim());
        }

        if (request.newPassword != null && !request.newPassword.trim().isEmpty()) {
            user.setPassword(request.newPassword);
        }

        userRepository.save(user);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Profile updated successfully");
        response.put("username", user.getUsername());
        response.put("role", user.getRole().toLowerCase());
        return ResponseEntity.ok(response);
    }
}
