// =========================================================
// SkillGraph - CognoDB Graph Schema
// =========================================================

// ---------------------------------------------------------
// Constraints
// ---------------------------------------------------------

CREATE CONSTRAINT developer_id_unique IF NOT EXISTS
FOR (d:Developer)
REQUIRE d.id IS UNIQUE;

CREATE CONSTRAINT skill_id_unique IF NOT EXISTS
FOR (s:Skill)
REQUIRE s.id IS UNIQUE;

CREATE CONSTRAINT project_id_unique IF NOT EXISTS
FOR (p:Project)
REQUIRE p.id IS UNIQUE;

CREATE CONSTRAINT technology_id_unique IF NOT EXISTS
FOR (t:Technology)
REQUIRE t.id IS UNIQUE;

CREATE CONSTRAINT job_id_unique IF NOT EXISTS
FOR (j:Job)
REQUIRE j.id IS UNIQUE;

CREATE CONSTRAINT company_id_unique IF NOT EXISTS
FOR (c:Company)
REQUIRE c.id IS UNIQUE;


// ---------------------------------------------------------
// Indexes
// ---------------------------------------------------------

CREATE INDEX developer_name_index IF NOT EXISTS
FOR (d:Developer)
ON (d.name);

CREATE INDEX skill_name_index IF NOT EXISTS
FOR (s:Skill)
ON (s.name);

CREATE INDEX technology_name_index IF NOT EXISTS
FOR (t:Technology)
ON (t.name);

CREATE INDEX job_title_index IF NOT EXISTS
FOR (j:Job)
ON (j.title);

CREATE INDEX company_name_index IF NOT EXISTS
FOR (c:Company)
ON (c.name);