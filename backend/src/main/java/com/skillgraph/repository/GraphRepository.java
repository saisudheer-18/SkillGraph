package com.skillgraph.repository;

import org.neo4j.driver.Driver;
import org.neo4j.driver.Record;
import org.neo4j.driver.Session;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Repository
public class GraphRepository {

    private final Driver driver;

    public GraphRepository(Driver driver) {
        this.driver = driver;
    }

    // =========================================================
    // GET COMPLETE MULTI-HOP DEVELOPER GRAPH
    // =========================================================

    public Map<String, Object> findDeveloperGraph(
            String developerId) {

        try (Session session = driver.session()) {

            return session.executeRead(tx -> {

                Map<String, Object> result =
                        new LinkedHashMap<>();

                // =================================================
                // 1. DEVELOPER
                // =================================================

                String developerQuery = """
                        MATCH (d:Developer {id: $developerId})

                        RETURN
                            d.id AS id,
                            d.name AS name,
                            d.location AS location,
                            d.email AS email,
                            d.experienceYears AS experienceYears
                        """;

                Record developerRecord = tx.run(
                        developerQuery,
                        Map.of("developerId", developerId)
                ).single();

                Map<String, Object> developer =
                        new LinkedHashMap<>();

                developer.put(
                        "id",
                        developerRecord.get("id").asString()
                );

                developer.put(
                        "name",
                        developerRecord.get("name").asString()
                );

                developer.put(
                        "location",
                        developerRecord.get("location").asString()
                );

                developer.put(
                        "email",
                        developerRecord.get("email").asString()
                );

                developer.put(
                        "experienceYears",
                        developerRecord
                                .get("experienceYears")
                                .asInt()
                );

                result.put(
                        "developer",
                        developer
                );


                // =================================================
                // 2. GET COMPLETE GRAPH
                // =================================================
                //
                // Developer
                //    ↓
                // Skills
                //    ↓
                // Jobs
                //    ↓
                // Companies
                //
                // Developer
                //    ↓
                // Projects
                //    ↓
                // Technologies
                //
                // Maximum 3 relationship hops.
                //
                // =================================================

                String graphQuery = """
                        MATCH p =
                            (d:Developer {id: $developerId})
                            -[*1..3]-
                            (n)

                        UNWIND relationships(p) AS r

                        WITH DISTINCT
                            r,
                            startNode(r) AS sourceNode,
                            endNode(r) AS targetNode

                        RETURN
                            sourceNode.id AS source,
                            targetNode.id AS target,
                            type(r) AS relationshipType,

                            labels(sourceNode) AS sourceLabels,
                            labels(targetNode) AS targetLabels,

                            sourceNode.name AS sourceName,
                            targetNode.name AS targetName,

                            sourceNode.title AS sourceTitle,
                            targetNode.title AS targetTitle,

                            sourceNode.location AS sourceLocation,
                            targetNode.location AS targetLocation
                        """;


                List<Record> records = tx.run(
                        graphQuery,
                        Map.of("developerId", developerId)
                ).list();


                // =================================================
                // 3. UNIQUE NODES
                // =================================================

                Map<String, Map<String, Object>> uniqueNodes =
                        new LinkedHashMap<>();


                // Add developer first

                Map<String, Object> developerNode =
                        new LinkedHashMap<>();

                developerNode.put(
                        "id",
                        developerId
                );

                developerNode.put(
                        "name",
                        developer.get("name")
                );

                developerNode.put(
                        "title",
                        ""
                );

                developerNode.put(
                        "location",
                        developer.get("location")
                );

                developerNode.put(
                        "type",
                        "Developer"
                );

                List<String> developerLabels =
                        new ArrayList<>();

                developerLabels.add(
                        "Developer"
                );

                developerNode.put(
                        "labels",
                        developerLabels
                );

                uniqueNodes.put(
                        developerId,
                        developerNode
                );


                // =================================================
                // 4. UNIQUE RELATIONSHIPS
                // =================================================

                Map<String, Map<String, Object>>
                        uniqueRelationships =
                        new LinkedHashMap<>();


                // =================================================
                // 5. PROCESS GRAPH RESULTS
                // =================================================

                for (Record record : records) {

                    String source =
                            getString(
                                    record,
                                    "source"
                            );

                    String target =
                            getString(
                                    record,
                                    "target"
                            );

                    String relationshipType =
                            getString(
                                    record,
                                    "relationshipType"
                            );


                    if (
                            source == null ||
                            source.isBlank() ||
                            target == null ||
                            target.isBlank()
                    ) {
                        continue;
                    }


                    // =================================================
                    // SOURCE NODE
                    // =================================================

                    Map<String, Object> sourceNode =
                            createNodeFromRecord(
                                    record,
                                    true
                            );

                    uniqueNodes.put(
                            source,
                            sourceNode
                    );


                    // =================================================
                    // TARGET NODE
                    // =================================================

                    Map<String, Object> targetNode =
                            createNodeFromRecord(
                                    record,
                                    false
                            );

                    uniqueNodes.put(
                            target,
                            targetNode
                    );


                    // =================================================
                    // RELATIONSHIP
                    // =================================================

                    String relationshipKey =
                            source
                            + "|"
                            + relationshipType
                            + "|"
                            + target;


                    if (
                            !uniqueRelationships
                                    .containsKey(
                                            relationshipKey
                                    )
                    ) {

                        Map<String, Object> relationship =
                                new LinkedHashMap<>();

                        relationship.put(
                                "source",
                                source
                        );

                        relationship.put(
                                "target",
                                target
                        );

                        relationship.put(
                                "type",
                                relationshipType
                        );

                        uniqueRelationships.put(
                                relationshipKey,
                                relationship
                        );
                    }
                }


                // =================================================
                // 6. REMOVE DEVELOPER FROM CONNECTED NODES
                // =================================================

                uniqueNodes.remove(
                        developerId
                );


                // =================================================
                // 7. CREATE FINAL LISTS
                // =================================================

                List<Map<String, Object>> nodes =
                        new ArrayList<>(
                                uniqueNodes.values()
                        );

                List<Map<String, Object>> relationships =
                        new ArrayList<>(
                                uniqueRelationships.values()
                        );


                // =================================================
                // 8. RESULT
                // =================================================

                result.put(
                        "nodes",
                        nodes
                );

                result.put(
                        "relationships",
                        relationships
                );

                result.put(
                        "nodeCount",
                        nodes.size() + 1
                );

                result.put(
                        "relationshipCount",
                        relationships.size()
                );


                return result;
            });
        }
    }


    // =========================================================
    // CREATE NODE FROM GRAPH RECORD
    // =========================================================

    private Map<String, Object> createNodeFromRecord(
            Record record,
            boolean source) {

        Map<String, Object> node =
                new LinkedHashMap<>();


        String id =
                getString(
                        record,
                        source
                                ? "source"
                                : "target"
                );


        String name =
                getString(
                        record,
                        source
                                ? "sourceName"
                                : "targetName"
                );


        String title =
                getString(
                        record,
                        source
                                ? "sourceTitle"
                                : "targetTitle"
                );


        String location =
                getString(
                        record,
                        source
                                ? "sourceLocation"
                                : "targetLocation"
                );


        List<String> labels =
                getStringList(
                        record,
                        source
                                ? "sourceLabels"
                                : "targetLabels"
                );


        String type =
                getPrimaryLabel(
                        labels
                );


        node.put(
                "id",
                id == null
                        ? ""
                        : id
        );

        node.put(
                "name",
                name == null
                        ? ""
                        : name
        );

        node.put(
                "title",
                title == null
                        ? ""
                        : title
        );

        node.put(
                "location",
                location == null
                        ? ""
                        : location
        );

        node.put(
                "type",
                type
        );

        node.put(
                "labels",
                labels
        );


        return node;
    }


    // =========================================================
    // SAFE STRING
    // =========================================================

    private String getString(
            Record record,
            String field) {

        if (
                !record.containsKey(field) ||
                record.get(field).isNull()
        ) {
            return "";
        }

        return record
                .get(field)
                .asString("");
    }


    // =========================================================
    // SAFE STRING LIST
    // =========================================================

    private List<String> getStringList(
            Record record,
            String field) {

        List<String> values =
                new ArrayList<>();

        if (
                !record.containsKey(field) ||
                record.get(field).isNull()
        ) {
            return values;
        }


        values.addAll(
                record.get(field).asList(
                        value -> value.asString()
                )
        );


        return values;
    }


    // =========================================================
    // PRIMARY LABEL
    // =========================================================

    private String getPrimaryLabel(
            List<String> labels) {

        if (
                labels == null ||
                labels.isEmpty()
        ) {
            return "Node";
        }

        return labels.get(0);
    }
}