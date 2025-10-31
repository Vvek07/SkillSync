package com.skillsync.skillsync.controller;

import com.skillsync.skillsync.dto.RecommendationRequest;
import com.skillsync.skillsync.model.Recommendation;
import com.skillsync.skillsync.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "*")
public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @PostMapping
    public ResponseEntity<?> generateRecommendations(@RequestBody RecommendationRequest request, Authentication authentication) {
        try {
            String email = authentication.getName();
            // In a real implementation, we would get the user ID from the database
            // For now, we'll use a placeholder
            String userId = "user-" + email.hashCode();
            
            Recommendation recommendation = recommendationService.generateRecommendations(userId, request.getSkills(), request.getExperience());
            return ResponseEntity.ok(recommendation);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to generate recommendations: " + e.getMessage());
        }
    }

    @GetMapping
    public ResponseEntity<?> getUserRecommendations(Authentication authentication) {
        try {
            String email = authentication.getName();
            // In a real implementation, we would get the user ID from the database
            // For now, we'll use a placeholder
            String userId = "user-" + email.hashCode();
            
            List<Recommendation> recommendations = recommendationService.getUserRecommendations(userId);
            return ResponseEntity.ok(recommendations);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Failed to fetch recommendations: " + e.getMessage());
        }
    }
}