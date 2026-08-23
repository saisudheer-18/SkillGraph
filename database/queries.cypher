// =========================================================
// SkillGraph - Required Cypher Queries
// =========================================================


// =========================================================
// QUERY 1 - List all developers
// =========================================================

MATCH (d:Developer)
RETURN
    d.id AS developerId,
    d.name AS developer,
    d.location AS location,
    d.experienceYears AS experienceYears
ORDER BY d.name;


// =========================================================
// QUERY 2 - List all skills of a developer
// Example: DEV001
// =========================================================

MATCH (d:Developer {id: 'DEV001'})-[:HAS_SKILL]->(s:Skill)
RETURN
    d.name AS developer,
    s.name AS skill,
    s.category AS category
ORDER BY s.name;


// =========================================================
// QUERY 3 - Find jobs requiring a particular skill
// Example: Java
// =========================================================

MATCH (j:Job)-[:REQUIRES]->(s:Skill {name: 'Java'})
RETURN
    j.id AS jobId,
    j.title AS jobTitle,
    j.location AS location,
    j.experience AS experience
ORDER BY j.title;


// =========================================================
// QUERY 4 - Find jobs offered by companies in Hyderabad
// =========================================================

MATCH
    (c:Company {location: 'Hyderabad'})-[:OFFERS]->(j:Job)
RETURN
    c.name AS company,
    j.title AS job,
    j.location AS jobLocation,
    j.experience AS experience
ORDER BY j.title;


// =========================================================
// QUERY 5 - Find projects built by a developer
// Example: DEV001
// =========================================================

MATCH (d:Developer {id: 'DEV001'})-[:BUILT]->(p:Project)
RETURN
    d.name AS developer,
    p.name AS project,
    p.description AS description
ORDER BY p.name;


// =========================================================
// QUERY 6 - Find technologies used in a developer's projects
// Example: DEV001
// =========================================================

MATCH
    (d:Developer {id: 'DEV001'})
        -[:BUILT]->(p:Project)
        -[:USES]->(t:Technology)
RETURN DISTINCT
    d.name AS developer,
    p.name AS project,
    t.name AS technology
ORDER BY p.name, t.name;


// =========================================================
// QUERY 7 - Multi-hop traversal
// Developer → Skill → Job → Company
//
// This is an important graph query.
// It finds jobs whose required skills match a developer's skills.
// =========================================================

MATCH
    (d:Developer {id: 'DEV001'})
        -[:HAS_SKILL]->(s:Skill)
        <-[:REQUIRES]-(j:Job)
        <-[:OFFERS]-(c:Company)
RETURN
    d.name AS developer,
    j.title AS job,
    c.name AS company,
    collect(DISTINCT s.name) AS matchingSkills
ORDER BY size(matchingSkills) DESC;


// =========================================================
// QUERY 8 - Job match score
//
// Calculates how many required skills a developer has.
// =========================================================

MATCH
    (d:Developer {id: 'DEV001'}),
    (j:Job)
OPTIONAL MATCH
    (d)-[:HAS_SKILL]->(s:Skill)
OPTIONAL MATCH
    (j)-[:REQUIRES]->(required:Skill)
WITH
    d,
    j,
    collect(DISTINCT s.id) AS developerSkillIds,
    collect(DISTINCT required.id) AS requiredSkillIds
WITH
    d,
    j,
    [skillId IN requiredSkillIds
        WHERE skillId IN developerSkillIds] AS matchedSkills,
    requiredSkillIds
RETURN
    d.name AS developer,
    j.title AS job,
    size(matchedSkills) AS matchedSkillCount,
    size(requiredSkillIds) AS requiredSkillCount,
    CASE
        WHEN size(requiredSkillIds) = 0 THEN 0
        ELSE round(
            100.0 * size(matchedSkills) / size(requiredSkillIds),
            2
        )
    END AS matchPercentage
ORDER BY matchPercentage DESC;


// =========================================================
// QUERY 9 - Best job recommendations
//
// Returns jobs ranked by skill match percentage.
// =========================================================

MATCH (d:Developer {id: 'DEV001'})
OPTIONAL MATCH (d)-[:HAS_SKILL]->(s:Skill)
WITH d, collect(DISTINCT s.id) AS developerSkillIds

MATCH (j:Job)-[:REQUIRES]->(required:Skill)
WITH
    d,
    developerSkillIds,
    j,
    collect(DISTINCT required.id) AS requiredSkillIds

WITH
    d,
    j,
    developerSkillIds,
    requiredSkillIds,
    [skillId IN requiredSkillIds
        WHERE skillId IN developerSkillIds] AS matchedSkills

RETURN
    d.name AS developer,
    j.id AS jobId,
    j.title AS job,
    j.location AS location,
    size(matchedSkills) AS matchedSkills,
    size(requiredSkillIds) AS requiredSkills,
    CASE
        WHEN size(requiredSkillIds) = 0 THEN 0
        ELSE round(
            100.0 * size(matchedSkills) / size(requiredSkillIds),
            2
        )
    END AS matchPercentage
ORDER BY matchPercentage DESC, j.title;


// =========================================================
// QUERY 10 - Developer → Project → Technology → Skill
//
// Another multi-hop graph traversal.
// =========================================================

MATCH
    (d:Developer {id: 'DEV001'})
        -[:BUILT]->(p:Project)
        -[:USES]->(t:Technology)
        -[:RELATED_TO]->(s:Skill)
RETURN DISTINCT
    d.name AS developer,
    p.name AS project,
    t.name AS technology,
    s.name AS relatedSkill
ORDER BY p.name, t.name, s.name;