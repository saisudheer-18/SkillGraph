package com.skillgraph.controller;

import com.skillgraph.service.GraphService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/graph")
@CrossOrigin(origins = "http://localhost:5173")
public class GraphController {

    private final GraphService graphService;

    public GraphController(
            GraphService graphService) {

        this.graphService =
                graphService;
    }

    @GetMapping("/developers/{developerId}")
    public ResponseEntity<Map<String, Object>>
    getDeveloperGraph(
            @PathVariable String developerId) {

        Map<String, Object> graph =
                graphService.getDeveloperGraph(
                        developerId
                );

        return ResponseEntity.ok(graph);
    }
}