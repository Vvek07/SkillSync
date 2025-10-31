package com.skillsync.skillsync.dto;

import lombok.Data;
import java.util.List;

@Data
public class ProfileDTO {
    private String id;
    private String name;
    private String email;
    private List<String> skills;
    private String education;
    private String experience;
}