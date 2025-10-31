package com.skillsync.skillsync.controller;

import com.skillsync.skillsync.dto.AuthRequest;
import com.skillsync.skillsync.dto.AuthResponse;
import com.skillsync.skillsync.dto.RegisterRequest;
import com.skillsync.skillsync.model.User;
import com.skillsync.skillsync.service.UserService;
import com.skillsync.skillsync.config.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody RegisterRequest registerRequest) {
        if (userService.existsByEmail(registerRequest.getEmail())) {
            return ResponseEntity.badRequest().body("Email is already taken!");
        }

        User user = userService.createUser(
                registerRequest.getName(),
                registerRequest.getEmail(),
                registerRequest.getPassword()
        );

        UserDetails userDetails = userService.loadUserByUsername(user.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        AuthResponse authResponse = new AuthResponse();
        authResponse.setToken(token);
        authResponse.setName(user.getName());
        authResponse.setEmail(user.getEmail());
        authResponse.setAdmin(user.isAdmin());

        return ResponseEntity.ok(authResponse);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest authRequest) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(authRequest.getEmail(), authRequest.getPassword())
            );
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Invalid credentials");
        }

        UserDetails userDetails = userService.loadUserByUsername(authRequest.getEmail());
        String token = jwtUtil.generateToken(userDetails);

        User user = userService.findByEmail(authRequest.getEmail()).orElse(null);

        AuthResponse authResponse = new AuthResponse();
        authResponse.setToken(token);
        authResponse.setName(user.getName());
        authResponse.setEmail(user.getEmail());
        authResponse.setAdmin(user.isAdmin());

        return ResponseEntity.ok(authResponse);
    }
}