package com.skillgraph.repository;

import org.neo4j.driver.Driver;
import org.neo4j.driver.Record;
import org.neo4j.driver.Session;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Repository
public class DeveloperRepository {

    private final Driver driver;

    public DeveloperRepository(Driver driver) {
        this.driver = driver;
    }


    // =========================================================
    // 1. GET ALL DEVELOPERS
    // =========================================================

    public List<Map<String, Object>> findAllDevelopers() {

        String cypher = """
                MATCH (d:Developer)

                RETURN
                    d.id AS developerId,
                    d.name AS name,
                    d.email AS email,
                    d.experienceYears AS experienceYears,
                    d.location AS location

                ORDER BY d.name
                """;


        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                List<Map<String, Object>> developers =
                        new ArrayList<>();


                for (Record record :
                        tx.run(cypher).list()) {

                    developers.add(
                            Map.of(
                                    "developerId",
                                    record.get("developerId").asString(),

                                    "name",
                                    record.get("name").asString(),

                                    "email",
                                    record.get("email").asString(),

                                    "experienceYears",
                                    record.get("experienceYears").asInt(),

                                    "location",
                                    record.get("location").asString()
                            )
                    );
                }


                return developers;
            });
        }
    }


    // =========================================================
    // 2. GET DEVELOPER BY ID
    // =========================================================

    public Map<String, Object> findDeveloperById(
            String developerId) {

        String cypher = """
                MATCH (d:Developer {id: $developerId})

                RETURN
                    d.id AS developerId,
                    d.name AS name,
                    d.email AS email,
                    d.experienceYears AS experienceYears,
                    d.location AS location
                """;


        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                Record record = tx.run(
                        cypher,
                        Map.of(
                                "developerId",
                                developerId
                        )
                ).single();


                return Map.of(
                        "developerId",
                        record.get("developerId").asString(),

                        "name",
                        record.get("name").asString(),

                        "email",
                        record.get("email").asString(),

                        "experienceYears",
                        record.get("experienceYears").asInt(),

                        "location",
                        record.get("location").asString()
                );
            });
        }
    }


    // =========================================================
    // 3. GET DEVELOPER SKILLS
    // =========================================================

    public List<Map<String, Object>> findDeveloperSkills(
            String developerId) {

        String cypher = """
                MATCH
                    (d:Developer {id: $developerId})
                    -[:HAS_SKILL]->(s:Skill)

                RETURN
                    s.id AS skillId,
                    s.name AS skill,
                    s.category AS category

                ORDER BY s.name
                """;


        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                List<Map<String, Object>> skills =
                        new ArrayList<>();


                for (Record record :
                        tx.run(
                                cypher,
                                Map.of(
                                        "developerId",
                                        developerId
                                )
                        ).list()) {

                    skills.add(
                            Map.of(
                                    "skillId",
                                    record.get("skillId").asString(),

                                    "skill",
                                    record.get("skill").asString(),

                                    "category",
                                    record.get("category").asString()
                            )
                    );
                }


                return skills;
            });
        }
    }


    // =========================================================
    // 4. GET DEVELOPER PROJECTS
    // =========================================================

    public List<Map<String, Object>> findDeveloperProjects(
            String developerId) {

        String cypher = """
                MATCH
                    (d:Developer {id: $developerId})
                    -[:BUILT]->(p:Project)

                RETURN
                    p.id AS projectId,
                    p.name AS name,
                    p.description AS description

                ORDER BY p.name
                """;


        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                List<Map<String, Object>> projects =
                        new ArrayList<>();


                for (Record record :
                        tx.run(
                                cypher,
                                Map.of(
                                        "developerId",
                                        developerId
                                )
                        ).list()) {

                    projects.add(
                            Map.of(
                                    "projectId",
                                    record.get("projectId").asString(),

                                    "name",
                                    record.get("name").asString(),

                                    "description",
                                    record.get("description").asString()
                            )
                    );
                }


                return projects;
            });
        }
    }


    // =========================================================
    // 5. GET DEVELOPER TECHNOLOGIES
    // =========================================================

    public List<Map<String, Object>> findDeveloperTechnologies(
            String developerId) {

        String cypher = """
                MATCH
                    (d:Developer {id: $developerId})
                    -[:BUILT]->(p:Project)
                    -[:USES]->(t:Technology)

                RETURN DISTINCT
                    p.id AS projectId,
                    p.name AS project,
                    t.id AS technologyId,
                    t.name AS name,
                    t.type AS type

                ORDER BY p.name, t.name
                """;


        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                List<Map<String, Object>> technologies =
                        new ArrayList<>();


                for (Record record :
                        tx.run(
                                cypher,
                                Map.of(
                                        "developerId",
                                        developerId
                                )
                        ).list()) {

                    technologies.add(
                            Map.of(
                                    "projectId",
                                    record.get("projectId").asString(),

                                    "project",
                                    record.get("project").asString(),

                                    "technologyId",
                                    record.get("technologyId").asString(),

                                    "name",
                                    record.get("name").asString(),

                                    "type",
                                    record.get("type").asString()
                            )
                    );
                }


                return technologies;
            });
        }
    }


    // =========================================================
    // 6. JOB RECOMMENDATIONS
    // =========================================================

    public List<Map<String, Object>> findDeveloperRecommendations(
            String developerId) {

        String cypher = """
                MATCH
                    (d:Developer {id: $developerId})
                    -[:HAS_SKILL]->(s:Skill)
                    <-[:REQUIRES]-(j:Job)
                    <-[:OFFERS]-(c:Company)

                WITH
                    d,
                    j,
                    c,
                    collect(DISTINCT s.name) AS matchingSkills

                RETURN
                    d.id AS developerId,
                    d.name AS developer,

                    j.id AS jobId,
                    j.title AS title,
                    j.location AS location,
                    j.experience AS experience,

                    c.id AS companyId,
                    c.name AS company,

                    matchingSkills,
                    size(matchingSkills) AS matchingSkillCount

                ORDER BY
                    matchingSkillCount DESC,
                    j.title
                """;


        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                List<Map<String, Object>> recommendations =
                        new ArrayList<>();


                for (Record record :
                        tx.run(
                                cypher,
                                Map.of(
                                        "developerId",
                                        developerId
                                )
                        ).list()) {

                    recommendations.add(
                            Map.of(
                                    "developerId",
                                    record.get("developerId").asString(),

                                    "developer",
                                    record.get("developer").asString(),

                                    "jobId",
                                    record.get("jobId").asString(),

                                    "title",
                                    record.get("title").asString(),

                                    "location",
                                    record.get("location").asString(),

                                    "experience",
                                    record.get("experience").asString(),

                                    "companyId",
                                    record.get("companyId").asString(),

                                    "company",
                                    record.get("company").asString(),

                                    "matchingSkills",
                                    record.get("matchingSkills").asList(),

                                    "matchingSkillCount",
                                    record.get("matchingSkillCount").asInt()
                            )
                    );
                }


                return recommendations;
            });
        }
    }
}