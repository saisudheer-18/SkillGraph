package com.skillgraph.controller;

import com.skillgraph.service.CognoDBTestService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/test")
public class CognoDBTestController {

    private final CognoDBTestService testService;

    public CognoDBTestController(CognoDBTestService testService) {
        this.testService = testService;
    }

    @GetMapping("/cognodb")
    public String testCognoDB() {

        return testService.testConnection();
    }
}