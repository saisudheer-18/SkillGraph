package com.skillgraph.service;

import org.neo4j.driver.Driver;
import org.neo4j.driver.Session;
import org.springframework.stereotype.Service;

@Service
public class CognoDBTestService {

    private final Driver driver;

    public CognoDBTestService(Driver driver) {
        this.driver = driver;
    }
    

    public String testConnection() {

        try (Session session = driver.session()) {

            String result = session
                    .run("RETURN 'CognoDB connection successful!' AS message")
                    .single()
                    .get("message")
                    .asString();

            return result;
        }
    }
}