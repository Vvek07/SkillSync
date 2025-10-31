package com.skillsync.skillsync.dto;

import lombok.Data;
import java.util.List;

@Data
public class RecommendationRequest {
    private List<String> skills;
    private String experience;
}