package com.skillsync.skillsync.dto;

import lombok.Data;
import java.util.List;

@Data
public class AuthRequest {
    private String email;
    private String password;
}