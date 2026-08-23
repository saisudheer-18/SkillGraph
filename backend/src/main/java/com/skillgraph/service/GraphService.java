package com.skillgraph.service;

import com.skillgraph.repository.GraphRepository;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class GraphService {

    private final GraphRepository graphRepository;

    public GraphService(
            GraphRepository graphRepository) {

        this.graphRepository =
                graphRepository;
    }

    public Map<String, Object> getDeveloperGraph(
            String developerId) {

        return graphRepository
                .findDeveloperGraph(
                        developerId
                );
    }
}