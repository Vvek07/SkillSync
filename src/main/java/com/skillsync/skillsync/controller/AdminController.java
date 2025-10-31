package com.skillsync.skillsync.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    // In a real implementation, this would interact with a service to manage job templates
    // For now, we'll return mock data

    @GetMapping("/jobs")
    public ResponseEntity<?> getAllJobs() {
        // Mock job templates data
        String mockJobs = "[{\"id\":\"1\",\"title\":\"Frontend Developer\",\"skills\":[\"React\",\"JavaScript\",\"HTML\",\"CSS\"],\"description\":\"Develop user-facing applications\"}," +
                "{\"id\":\"2\",\"title\":\"Backend Developer\",\"skills\":[\"Java\",\"Spring Boot\",\"MongoDB\"],\"description\":\"Develop server-side applications\"}]";
        
        return ResponseEntity.ok(mockJobs);
    }

    @PostMapping("/jobs")
    public ResponseEntity<?> createJob(@RequestBody String jobData) {
        // In a real implementation, this would save the job template
        return ResponseEntity.ok("{\"message\":\"Job template created successfully\"}");
    }

    @PutMapping("/jobs/{id}")
    public ResponseEntity<?> updateJob(@PathVariable String id, @RequestBody String jobData) {
        // In a real implementation, this would update the job template
        return ResponseEntity.ok("{\"message\":\"Job template updated successfully\"}");
    }

    @DeleteMapping("/jobs/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable String id) {
        // In a real implementation, this would delete the job template
        return ResponseEntity.ok("{\"message\":\"Job template deleted successfully\"}");
    }
}