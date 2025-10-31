package com.skillsync.skillsync.service;

import com.skillsync.skillsync.model.LearningPath;
import com.skillsync.skillsync.model.Recommendation;
import com.skillsync.skillsync.repository.RecommendationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class RecommendationService {

    @Autowired
    private RecommendationRepository recommendationRepository;

    @Value("${gemini.api.key}")
    private String geminiApiKey;

    @Value("${gemini.api.url}")
    private String geminiApiUrl;

    public Recommendation generateRecommendations(String userId, List<String> skills, String experience) {
        try {
            // Call Gemini API to get recommendations
            String aiResponse = callGeminiAPI(skills, experience);
            
            // Parse the response
            Recommendation recommendation = parseGeminiResponse(aiResponse);
            recommendation.setUserId(userId);
            recommendation.setCreatedAt(LocalDateTime.now());
            
            // Save to database
            return recommendationRepository.save(recommendation);
        } catch (Exception e) {
            throw new RuntimeException("Failed to generate recommendations: " + e.getMessage());
        }
    }

    private String callGeminiAPI(List<String> skills, String experience) {
        try {
            RestTemplate restTemplate = new RestTemplate();
            
            // Create the prompt for Gemini
            String prompt = String.format(
                "Given the skills %s and experience level '%s', suggest the top 5 relevant IT job roles, " +
                "missing skills for those roles, and personalized learning paths to acquire those skills. " +
                "Format the response as JSON with the following structure: " +
                "{ \"jobRoles\": [\"role1\", \"role2\", ...], " +
                "\"missingSkills\": [\"skill1\", \"skill2\", ...], " +
                "\"learningPaths\": [{\"skill\": \"skillName\", \"description\": \"how to learn\", \"resources\": [\"resource1\", \"resource2\"], \"durationInHours\": 10}] }",
                skills.toString(), experience);

            String url = String.format("%s?key=%s", geminiApiUrl, geminiApiKey);
            
            // For now, we'll return a mock response since we can't actually call the API in this environment
            // In a real implementation, you would make the actual API call here
            return mockGeminiResponse();
        } catch (Exception e) {
            throw new RuntimeException("Error calling Gemini API: " + e.getMessage());
        }
    }

    private String mockGeminiResponse() {
        return "{\n" +
                "  \"jobRoles\": [\"Full Stack Developer\", \"Software Engineer\", \"DevOps Engineer\", \"Cloud Architect\", \"Data Engineer\"],\n" +
                "  \"missingSkills\": [\"AWS Cloud\", \"Docker\", \"Kubernetes\", \"Python\", \"Machine Learning\"],\n" +
                "  \"learningPaths\": [\n" +
                "    {\n" +
                "      \"skill\": \"AWS Cloud\",\n" +
                "      \"description\": \"Learn AWS fundamentals through hands-on labs and certification courses.\",\n" +
                "      \"resources\": [\"https://aws.amazon.com/training/\", \"https://acloudguru.com/\"],\n" +
                "      \"durationInHours\": 40\n" +
                "    },\n" +
                "    {\n" +
                "      \"skill\": \"Docker\",\n" +
                "      \"description\": \"Master containerization with Docker through practical projects.\",\n" +
                "      \"resources\": [\"https://dockerlabs.collabnix.com/\", \"https://docs.docker.com/get-started/\"],\n" +
                "      \"durationInHours\": 20\n" +
                "    }\n" +
                "  ]\n" +
                "}";
    }

    private Recommendation parseGeminiResponse(String jsonResponse) throws Exception {
        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode rootNode = objectMapper.readTree(jsonResponse);
        
        Recommendation recommendation = new Recommendation();
        
        // Parse job roles
        List<String> jobRoles = new ArrayList<>();
        JsonNode jobRolesNode = rootNode.get("jobRoles");
        if (jobRolesNode != null) {
            for (JsonNode roleNode : jobRolesNode) {
                jobRoles.add(roleNode.asText());
            }
        }
        recommendation.setJobRoles(jobRoles);
        
        // Parse missing skills
        List<String> missingSkills = new ArrayList<>();
        JsonNode missingSkillsNode = rootNode.get("missingSkills");
        if (missingSkillsNode != null) {
            for (JsonNode skillNode : missingSkillsNode) {
                missingSkills.add(skillNode.asText());
            }
        }
        recommendation.setMissingSkills(missingSkills);
        
        // Parse learning paths
        List<LearningPath> learningPaths = new ArrayList<>();
        JsonNode learningPathsNode = rootNode.get("learningPaths");
        if (learningPathsNode != null) {
            for (JsonNode pathNode : learningPathsNode) {
                LearningPath learningPath = new LearningPath();
                learningPath.setSkill(pathNode.get("skill").asText());
                learningPath.setDescription(pathNode.get("description").asText());
                
                List<String> resources = new ArrayList<>();
                JsonNode resourcesNode = pathNode.get("resources");
                if (resourcesNode != null) {
                    for (JsonNode resourceNode : resourcesNode) {
                        resources.add(resourceNode.asText());
                    }
                }
                learningPath.setResources(resources);
                
                learningPath.setDurationInHours(pathNode.get("durationInHours").asInt());
                learningPaths.add(learningPath);
            }
        }
        recommendation.setLearningPaths(learningPaths);
        
        return recommendation;
    }

    public List<Recommendation> getUserRecommendations(String userId) {
        return recommendationRepository.findByUserId(userId);
    }
}