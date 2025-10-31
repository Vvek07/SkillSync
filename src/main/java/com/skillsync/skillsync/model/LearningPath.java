package com.skillsync.skillsync.model;

import lombok.Data;
import java.util.List;

@Data
public class LearningPath {
    private String skill;
    private String description;
    private List<String> resources;
    private int durationInHours;
}