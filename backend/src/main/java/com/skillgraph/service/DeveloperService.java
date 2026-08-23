package com.skillgraph.service;

import com.skillgraph.repository.DeveloperRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class DeveloperService {

    private final DeveloperRepository developerRepository;

    public DeveloperService(DeveloperRepository developerRepository) {
        this.developerRepository = developerRepository;
    }

    // =========================================================
    // 1. GET ALL DEVELOPERS
    // =========================================================

    public List<Map<String, Object>> getAllDevelopers() {

        return developerRepository.findAllDevelopers();
    }


    // =========================================================
    // 2. GET DEVELOPER BY ID
    // =========================================================

    public Map<String, Object> getDeveloperById(
            String developerId) {

        return developerRepository.findDeveloperById(
                developerId
        );
    }


    // =========================================================
    // 3. GET DEVELOPER SKILLS
    // =========================================================

    public List<Map<String, Object>> getDeveloperSkills(
            String developerId) {

        return developerRepository.findDeveloperSkills(
                developerId
        );
    }


    // =========================================================
    // 4. GET DEVELOPER PROJECTS
    // =========================================================

    public List<Map<String, Object>> getDeveloperProjects(
            String developerId) {

        return developerRepository.findDeveloperProjects(
                developerId
        );
    }


    // =========================================================
    // 5. GET TECHNOLOGIES USED BY DEVELOPER PROJECTS
    // =========================================================

    public List<Map<String, Object>> getDeveloperTechnologies(
            String developerId) {

        return developerRepository.findDeveloperTechnologies(
                developerId
        );
    }


    // =========================================================
    // 6. GET JOB RECOMMENDATIONS
    // =========================================================

    public List<Map<String, Object>> getDeveloperRecommendations(
            String developerId) {

        return developerRepository.findDeveloperRecommendations(
                developerId
        );
    }
}