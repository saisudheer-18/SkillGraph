package com.skillgraph.controller;

import com.skillgraph.service.DeveloperService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/developers")
public class DeveloperController {

    private final DeveloperService developerService;

    public DeveloperController(DeveloperService developerService) {
        this.developerService = developerService;
    }

    // =========================================================
    // 1. GET ALL DEVELOPERS
    // =========================================================

    @GetMapping
    public List<Map<String, Object>> getAllDevelopers() {
        return developerService.getAllDevelopers();
    }

    // =========================================================
    // 2. GET DEVELOPER BY ID
    // =========================================================

    @GetMapping("/{developerId}")
    public Map<String, Object> getDeveloperById(
            @PathVariable String developerId) {

        return developerService.getDeveloperById(developerId);
    }

    // =========================================================
    // 3. GET DEVELOPER SKILLS
    // =========================================================

    @GetMapping("/{developerId}/skills")
    public List<Map<String, Object>> getDeveloperSkills(
            @PathVariable String developerId) {

        return developerService.getDeveloperSkills(developerId);
    }

    // =========================================================
    // 4. GET DEVELOPER PROJECTS
    // =========================================================

    @GetMapping("/{developerId}/projects")
    public List<Map<String, Object>> getDeveloperProjects(
            @PathVariable String developerId) {

        return developerService.getDeveloperProjects(developerId);
    }

    // =========================================================
    // 5. GET DEVELOPER TECHNOLOGIES
    // =========================================================

    @GetMapping("/{developerId}/technologies")
    public List<Map<String, Object>> getDeveloperTechnologies(
            @PathVariable String developerId) {

        return developerService.getDeveloperTechnologies(developerId);
    }

    // =========================================================
    // 6. GET JOB RECOMMENDATIONS
    // =========================================================

    @GetMapping("/{developerId}/recommendations")
    public List<Map<String, Object>> getDeveloperRecommendations(
            @PathVariable String developerId) {

        return developerService.getDeveloperRecommendations(
                developerId
        );
    }
}