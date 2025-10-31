package com.skillsync.skillsync.controller;

import com.skillsync.skillsync.dto.ProfileDTO;
import com.skillsync.skillsync.model.User;
import com.skillsync.skillsync.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserService userService;

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile(Authentication authentication) {
        String email = authentication.getName();
        Optional<User> userOptional = userService.findByEmail(email);
        
        if (userOptional.isPresent()) {
            User user = userOptional.get();
            ProfileDTO profileDTO = new ProfileDTO();
            profileDTO.setId(user.getId());
            profileDTO.setName(user.getName());
            profileDTO.setEmail(user.getEmail());
            profileDTO.setSkills(user.getSkills());
            profileDTO.setEducation(user.getEducation());
            profileDTO.setExperience(user.getExperience());
            
            return ResponseEntity.ok(profileDTO);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody ProfileDTO profileDTO, Authentication authentication) {
        String email = authentication.getName();
        Optional<User> userOptional = userService.findByEmail(email);
        
        if (userOptional.isPresent()) {
            User updatedUser = userService.updateUser(
                    profileDTO.getId(),
                    profileDTO.getName(),
                    profileDTO.getEmail(),
                    profileDTO.getEducation(),
                    profileDTO.getExperience(),
                    profileDTO.getSkills()
            );
            
            if (updatedUser != null) {
                return ResponseEntity.ok(updatedUser);
            } else {
                return ResponseEntity.badRequest().body("Failed to update profile");
            }
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}