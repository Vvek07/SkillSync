package com.skillsync.skillsync.dto;

import lombok.Data;

@Data
public class AuthResponse {
    private String token;
    private String name;
    private String email;
    private boolean isAdmin;
}