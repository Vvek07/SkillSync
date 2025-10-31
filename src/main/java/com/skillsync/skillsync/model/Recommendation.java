package com.skillsync.skillsync.model;

import lombok.Data;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Document(collection = "recommendations")
public class Recommendation {
    @Id
    private String id;
    private String userId;
    private List<String> jobRoles;
    private List<String> missingSkills;
    private List<LearningPath> learningPaths;
    private LocalDateTime createdAt;
}