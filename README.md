# SkillGraph

> Graph-Based Developer Skill & Job Recommendation Platform built with React, Spring Boot, CognoDB, and the Neo4j Java Driver.

SkillGraph is a graph-powered developer discovery and job recommendation platform.

It models developers, skills, projects, technologies, jobs, and companies as connected graph entities. Instead of treating skills and job requirements as isolated records, SkillGraph uses relationships between these entities to discover relevant job opportunities.

The application provides an interactive dashboard where users can explore developers, inspect their connected skills and projects, visualize their knowledge graph, and view jobs recommended based on graph relationships.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Why a Graph Database](#-why-a-graph-database)
- [Key Features](#-key-features)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Data Model](#-data-model)
- [Graph Model Diagram](#-graph-model-diagram)
- [Graph Entities](#-graph-entities)
- [Relationships](#-relationships)
- [Project Structure](#-project-structure)
- [Database](#-database)
- [Seed Data](#-seed-data)
- [Cypher Queries](#-cypher-queries)
- [Job Recommendation Logic](#-job-recommendation-logic)
- [Backend API](#-backend-api)
- [Frontend](#-frontend)
- [Environment Configuration](#-environment-configuration)
- [Local Setup](#-local-setup)
- [CognoDB Cloud Setup](#-cognodb-cloud-setup)
- [Running the Application](#-running-the-application)
- [Testing](#-testing)
- [Screenshots](#-screenshots)
- [Error Handling](#-error-handling)
- [Security](#-security)
- [Design Decisions](#-design-decisions)
- [Future Improvements](#-future-improvements)
- [Known Limitations](#-known-limitations)
- [Demo](#-demo)
- [Repository](#-repository)
- [Author](#-author)

---

# 🎯 Overview

SkillGraph solves a developer-to-job discovery problem using a graph database.

A developer may have multiple skills, projects, technologies, and previous work experience. A job may require multiple skills and belong to a particular company.

A relational approach can represent these entities, but finding meaningful multi-hop connections can become increasingly complex as the number of relationships grows.

SkillGraph represents these connections directly in a graph.

For example:

```text
Developer
   │
   ├── HAS_SKILL ──> Java
   │
   ├── HAS_SKILL ──> React
   │
   ├── BUILT ──────> Expense Tracker
   │
   └── WORKED_AT ──> TechNova Solutions
                            │
                            └── OFFERS ──> Java Full Stack Developer
                                                   │
                                                   ├── REQUIRES ──> Java
                                                   ├── REQUIRES ──> React
                                                   ├── REQUIRES ──> SQL
                                                   └── REQUIRES ──> Git
````

The graph makes it possible to discover relationships between developers and jobs through their connected skills.

---

# 💡 Problem Statement

Traditional job matching often relies on:

* Keyword matching
* Flat skill lists
* Simple database filters
* Manual profile searches

These approaches can miss meaningful relationships.

For example, a developer may not explicitly list every technology used in a project, but the project itself may use technologies that are related to the developer's skills.

SkillGraph addresses this by connecting:

```text
Developers
     ↓
Skills
     ↓
Projects
     ↓
Technologies
     ↓
Jobs
     ↓
Companies
```

This creates a connected knowledge graph that can be explored and queried.

---

# 🧠 Why a Graph Database?

A graph database is a natural fit for this use case because the core of the application is relationships.

The important questions are not only:

> "What skills does this developer have?"

but also:

> "Which jobs require skills connected to this developer?"

and:

> "Which projects use technologies related to the developer's skills?"

and:

> "Which companies offer jobs that match the developer's graph?"

These are relationship-heavy queries.

## Example

A developer can be connected to:

```text
Developer
   ↓
HAS_SKILL
   ↓
Skill
   ↓
REQUIRES
   ↓
Job
   ↓
OFFERS
   ↓
Company
```

This type of multi-hop traversal is naturally expressed using graph patterns.

Instead of joining multiple relational tables, the graph directly follows relationships.

---

# ✨ Key Features

## Developer Dashboard

The dashboard provides:

* Developer overview
* Developer count
* Skills overview
* Projects overview
* Technologies overview
* Jobs overview
* Company overview

---

## Developer Profiles

Each developer profile displays:

* Name
* Location
* Experience
* Email
* Skills
* Projects
* Technologies
* Knowledge graph
* Recommended jobs

---

## Skill Graph

The interactive graph allows users to explore:

* Developers
* Skills
* Projects
* Technologies
* Jobs
* Companies

Users can:

* Drag the graph
* Zoom in and out
* Fit the graph
* Filter graph categories
* Search connected entities
* Inspect graph connections

---

## Graph-Based Job Matching

Jobs are recommended based on graph-connected skills.

For example:

```text
Developer
   ↓ HAS_SKILL
React
   ↑ REQUIRES
Job
```

creates a graph-based match.

Multiple matching skills increase the recommendation strength.

---

## Job Details

Users can select:

```text
View Opportunity →
```

to inspect the corresponding job opportunity.

---

# 🛠 Technology Stack

## Frontend

* React
* JavaScript
* HTML5
* CSS3
* React Router
* React Flow / XYFlow

## Backend

* Java
* Spring Boot
* REST APIs
* Neo4j Java Driver

## Graph Database

* CognoDB
* Neo4j-compatible graph access through the official Neo4j Java Driver

## Development Tools

* Git
* GitHub
* VS Code
* Maven
* Postman

---

# 🏗 Architecture

```text
                    ┌──────────────────────┐
                    │      React UI        │
                    │                      │
                    │ Dashboard             │
                    │ Developer Details     │
                    │ Skill Graph           │
                    │ Recommended Jobs     │
                    └──────────┬───────────┘
                               │
                               │ REST API
                               ▼
                    ┌──────────────────────┐
                    │    Spring Boot       │
                    │      Backend         │
                    │                      │
                    │ Controllers          │
                    │ Services             │
                    │ Graph Access         │
                    │ Error Handling       │
                    └──────────┬───────────┘
                               │
                               │ Official
                               │ Neo4j Driver
                               ▼
                    ┌──────────────────────┐
                    │       CognoDB        │
                    │                      │
                    │ Developer            │
                    │ Skill                │
                    │ Project              │
                    │ Technology           │
                    │ Job                  │
                    │ Company              │
                    └──────────────────────┘
```

---

# 🗃 Data Model

SkillGraph uses six primary node types:

```text
Developer
Skill
Project
Technology
Job
Company
```

---

# 📊 Graph Model Diagram

```text
                         ┌─────────────┐
                         │   Company   │
                         └──────┬──────┘
                                │
                              OFFERS
                                │
                                ▼
                         ┌─────────────┐
                         │     Job     │
                         └──────┬──────┘
                                │
                             REQUIRES
                                │
                                ▼
                         ┌─────────────┐
                         │    Skill    │
                         └──────▲──────┘
                                │
                           HAS_SKILL
                                │
                                │
                         ┌──────┴──────┐
                         │  Developer  │
                         └──────┬──────┘
                                │
                         ┌──────┴───────┐
                         │              │
                       BUILT         WORKED_AT
                         │              │
                         ▼              ▼
                   ┌───────────┐  ┌───────────┐
                   │  Project  │  │  Company  │
                   └─────┬─────┘  └───────────┘
                         │
                        USES
                         │
                         ▼
                  ┌──────────────┐
                  │ Technology   │
                  └──────┬───────┘
                         │
                     RELATED_TO
                         │
                         ▼
                      Skill
```

---

# 🧩 Graph Entities

## Developer

Represents a software developer.

Example properties:

```text
id
name
email
location
experienceYears
```

Example:

```text
DEV001
Sai Kumar
Hyderabad
1 Year
```

---

## Skill

Represents a technical skill.

Examples:

```text
Java
Spring Boot
React
JavaScript
SQL
MySQL
Git
Docker
REST APIs
AWS
```

---

## Project

Represents a project built by a developer.

Examples:

```text
Women Health Support Platform
Expense Tracker
E-Commerce Platform
Digital Banking Platform
Cloud Monitoring Dashboard
```

---

## Technology

Represents technologies used by projects.

Examples:

```text
Spring
React.js
Node.js
MySQL
Docker
Amazon Web Services
Git
```

---

## Job

Represents a job opportunity.

Examples:

```text
Java Full Stack Developer
Spring Boot Developer
React Frontend Developer
Java Backend Developer
Cloud Application Developer
Full Stack Software Engineer
```

---

## Company

Represents the organization offering a job.

Examples:

```text
TechNova Solutions
CloudMatrix Technologies
DataSphere Labs
InnovateHub Systems
NextGen Digital
```

---

# 🔗 Relationships

The main graph relationships are:

| Relationship | Meaning                       |
| ------------ | ----------------------------- |
| `HAS_SKILL`  | Developer has a skill         |
| `BUILT`      | Developer built a project     |
| `WORKED_AT`  | Developer worked at a company |
| `USES`       | Project uses a technology     |
| `RELATED_TO` | Technology relates to a skill |
| `OFFERS`     | Company offers a job          |
| `REQUIRES`   | Job requires a skill          |

Example:

```cypher
(d:Developer)-[:HAS_SKILL]->(s:Skill)
```

and:

```cypher
(j:Job)-[:REQUIRES]->(s:Skill)
```

---

# 📁 Project Structure

```text
SkillGraph/
│
├── backend/
│   │
│   ├── src/
│   │   └── main/
│   │       ├── java/
│   │       │   └── com/
│   │       │       └── skillgraph/
│   │       │           ├── config/
│   │       │           ├── controller/
│   │       │           ├── service/
│   │       │           └── ...
│   │       │
│   │       └── resources/
│   │           └── application.properties
│   │
│   └── pom.xml
│
├── database/
│   ├── schema.cypher
│   ├── seed.cypher
│   └── queries.cypher
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── ...
│   │
│   ├── package.json
│   └── ...
│
├── screenshots/
│
├── README.md
│
└── .gitignore
```

---

# 🗄 Database

The project includes database scripts inside:

```text
database/
```

The scripts are separated into:

```text
schema.cypher
seed.cypher
queries.cypher
```

This keeps database structure, data loading, and application queries clearly separated.

---

# 🌱 Seed Data

The repository contains a realistic SkillGraph seed dataset.

The seed includes:

```text
5 Developers
10 Skills
7 Technologies
5 Projects
6 Jobs
5 Companies
```

Total:

```text
38 Nodes
89 Relationships
```

The seed data includes developers such as:

```text
Sai Kumar
Rahul Sharma
Ananya Reddy
Vikram Singh
Priya Nair
```

and jobs such as:

```text
Java Full Stack Developer
Spring Boot Developer
React Frontend Developer
Java Backend Developer
Cloud Application Developer
Full Stack Software Engineer
```

The complete seed script is available at:

```text
database/seed.cypher
```

---

# 🔎 Cypher Queries

The project contains Cypher queries in:

```text
database/queries.cypher
```

The queries demonstrate:

* Developer lookup
* Skill traversal
* Project traversal
* Technology traversal
* Company relationships
* Job matching
* Multi-hop graph traversal

---

# 🔥 Multi-Hop Traversal

One important graph traversal is:

```text
Developer
   ↓
HAS_SKILL
   ↓
Skill
   ↑
REQUIRES
   │
Job
```

Example:

```cypher
MATCH (d:Developer {id: $developerId})
      -[:HAS_SKILL]->
      (s:Skill)
      <-[:REQUIRES]-
      (j:Job)
RETURN
    d.name AS developer,
    j.id AS jobId,
    j.title AS jobTitle,
    collect(DISTINCT s.name) AS matchingSkills,
    count(DISTINCT s) AS matchingSkillCount
ORDER BY matchingSkillCount DESC
```

This is a multi-hop traversal that connects a developer to jobs through shared skills.

---

# 🧠 Job Recommendation Logic

The recommendation system uses graph relationships rather than a hard-coded list.

The basic matching path is:

```text
Developer
   ↓ HAS_SKILL
Skill
   ↑ REQUIRES
Job
```

For each job, the application identifies skills shared by:

```text
Developer skills
        ∩
Job required skills
```

The number of matching skills is used to rank the recommendations.

For example:

```text
Sai Kumar

Skills:
Java
Spring Boot
React
JavaScript
SQL
MySQL
Git
```

A job requiring:

```text
Java
Spring Boot
React
SQL
Git
```

has five matching skills.

This produces a stronger graph match than a job with only one matching skill.

---

# 🔐 Parameterized Queries

The backend uses the official Neo4j Java Driver.

Database values should be passed as parameters rather than concatenated into Cypher strings.

Preferred pattern:

```java
session.run(
    query,
    Values.parameters(
        "developerId",
        developerId
    )
);
```

This avoids unsafe string-concatenated Cypher and keeps query execution parameterized.

Example:

```cypher
MATCH (d:Developer {id: $developerId})
RETURN d
```

The application supplies:

```text
developerId
```

as a query parameter.

---

# 🔌 Backend API

The Spring Boot backend exposes REST endpoints for the frontend.

Typical operations include:

```text
GET /api/developers
GET /api/developers/{developerId}
GET /api/projects
GET /api/technologies
GET /api/jobs
```

The exact available endpoints are implemented in the backend controllers.

---

# 🎨 Frontend

The frontend is built with React.

Main application areas include:

## Dashboard

Provides an overview of the graph.

## Developers

Displays available developers.

## Developer Details

Displays:

* Developer information
* Skills
* Projects
* Technologies
* Knowledge graph
* Recommended jobs

## SkillGraph

Provides an interactive graph visualization.

## Recommended Jobs

Displays graph-matched jobs and matching skills.

## Job Details

Allows users to inspect a recommended job opportunity.

---

# 🧭 User Flow

```text
Dashboard
    ↓
Developers
    ↓
Select Developer
    ↓
Developer Details
    ↓
Explore Skills
    ↓
Explore Projects
    ↓
Explore Technologies
    ↓
Explore Knowledge Graph
    ↓
View Recommended Jobs
    ↓
View Opportunity
    ↓
Job Details
```

---

# ⚙️ Environment Configuration

Connection credentials are never committed to the repository.

The backend uses environment variables:

```text
COGNODB_URI
COGNODB_USERNAME
COGNODB_PASSWORD
```

Example:

```text
COGNODB_URI=your-cognodb-uri
COGNODB_USERNAME=your-username
COGNODB_PASSWORD=your-password
```

Never commit the real password.

---

# 🛠 Local Setup

## Prerequisites

Install:

* Java 17+
* Maven
* Node.js
* npm
* CognoDB / compatible graph database instance
* Git

Verify Java:

```bash
java -version
```

Verify Maven:

```bash
mvn -version
```

Verify Node:

```bash
node -v
```

Verify npm:

```bash
npm -v
```

---

# ☁️ CognoDB Cloud Setup

Create a CognoDB Cloud instance according to the CognoDB Cloud setup process.

After provisioning the instance, obtain:

```text
URI
Username
Password
```

Configure them through environment variables.

Example:

```text
COGNODB_URI=<your-instance-uri>
COGNODB_USERNAME=<your-username>
COGNODB_PASSWORD=<your-password>
```

Do not put the actual password into:

```text
application.properties
```

or any committed source file.

---

# 🗃 Load Database Schema

From the repository:

```text
database/schema.cypher
```

Run the schema/constraint definitions against your CognoDB instance.

---

# 🌱 Load Seed Data

Run:

```text
database/seed.cypher
```

This creates the SkillGraph dataset.

After loading the seed data, verify:

```cypher
MATCH (n)
RETURN count(n) AS totalNodes;
```

Expected:

```text
38
```

Verify relationships:

```cypher
MATCH ()-[r]->()
RETURN count(r) AS totalRelationships;
```

Expected:

```text
89
```

---

# ▶️ Running the Backend

Open a terminal:

```bash
cd backend
```

Set environment variables.

Windows PowerShell example:

```powershell
$env:COGNODB_URI="YOUR_URI"
$env:COGNODB_USERNAME="YOUR_USERNAME"
$env:COGNODB_PASSWORD="YOUR_PASSWORD"
```

Start Spring Boot:

```bash
mvn spring-boot:run
```

The backend runs on:

```text
http://localhost:8080
```

---

# ▶️ Running the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

The frontend normally runs on:

```text
http://localhost:5173
```

---

# 🧪 Testing

## Test Developers

```text
GET /api/developers
```

## Test Developer Details

```text
GET /api/developers/DEV001
```

Expected developer:

```text
Sai Kumar
```

## Test Another Developer

```text
GET /api/developers/DEV005
```

Expected developer:

```text
Priya Nair
```

---

# 🔍 Graph Verification

Verify a developer:

```cypher
MATCH (d:Developer {id: 'DEV001'})
RETURN d;
```

Verify connections:

```cypher
MATCH (d:Developer {id: 'DEV001'})-[r]-(n)
RETURN d, r, n;
```

Verify job matching:

```cypher
MATCH (d:Developer {id: $developerId})
      -[:HAS_SKILL]->
      (s:Skill)
      <-[:REQUIRES]-
      (j:Job)
RETURN
    d.name AS developer,
    j.id AS jobId,
    j.title AS jobTitle,
    collect(DISTINCT s.name) AS matchingSkills,
    count(DISTINCT s) AS matchingSkillCount
ORDER BY matchingSkillCount DESC;
```

---

# 🚨 Error Handling

The application is designed to handle common failure scenarios gracefully.

Examples include:

* Database unavailable
* Invalid developer ID
* Empty developer results
* Missing job information
* Missing graph relationships
* API request failures
* Invalid navigation routes

The frontend provides appropriate loading, empty, and error states instead of leaving the user with an unexplained blank screen.

---

# 🔒 Security

The project follows these principles:

* Database passwords are stored in environment variables.
* Credentials are not committed to GitHub.
* Cypher queries use parameters.
* No password is hard-coded into the source code.
* `.env` and other sensitive files are excluded through `.gitignore`.

---

# 🎨 UI/UX Design

The application focuses on:

* Clear navigation
* Readable typography
* Consistent cards
* Visual hierarchy
* Responsive layouts
* Graph visualization
* Loading states
* Empty states
* Error states
* Clear call-to-action buttons

The knowledge graph provides a visual way for non-technical users to understand how developers, skills, projects, technologies, jobs, and companies are connected.

---

# 📸 Screenshots

Screenshots are available in:

```text
screenshots/
```

Recommended screenshots include:

### Dashboard

![Dashboard](screenshots/01-dashboard-1.png)

![Dashboard](screenshots/01-dashboard-2.png)

![Dashboard](screenshots/01-dashboard-3.png)

### Developer Details

![Developer Details](screenshots/02-developer-details.png)

![Developer Details](screenshots/02-developer-details-2.png)

![Developer Details](screenshots/02-developer-details-3.png)

### Knowledge Graph

![Knowledge Graph](screenshots/03-knowledge-graph.png)

![Knowledge Graph](screenshots/03-knowledge-graph-1.png)

![Knowledge Graph](screenshots/03-knowledge-graph-2.png)
### Recommended Jobs

![Recommended Jobs](screenshots/04-job-recommendations-0.png)

![Recommended Jobs](screenshots/04-job-recommendations-1.png)

![Recommended Jobs](screenshots/04-job-recommendations-2.png)


---

# 🎥 Screen Recording

**Demo Video:**

> [SCREEN_RECORDING_URL](https://drive.google.com/file/d/1HY25Msl_ovwLXEmkrBT9BnuXVGyzBFcv/view?usp=sharing)

The recording demonstrates:

1. Dashboard
2. Developer selection
3. Developer details
4. Skills
5. Projects
6. Technologies
7. Knowledge graph
8. Graph filtering
9. Job recommendations
10. Matching skills
11. View Opportunity
12. Job details

---

# 🧠 Why This Use Case Benefits From Graph Technology

The key advantage is the ability to navigate relationships.

For example:

```text
Developer
    ↓
Skill
    ↓
Job
    ↓
Company
```

can be traversed directly.

A more complex path can also be explored:

```text
Developer
    ↓
Project
    ↓
Technology
    ↓
Skill
    ↓
Job
    ↓
Company
```

As the graph grows, these relationships become increasingly useful for discovery and recommendation.

This makes the graph model suitable for:

* Job recommendation
* Skill discovery
* Developer discovery
* Technology analysis
* Project exploration
* Company matching

---

# 📐 Design Decisions

## Why React?

React provides a component-based architecture suitable for creating an interactive dashboard.

## Why Spring Boot?

Spring Boot provides:

* REST API support
* Dependency injection
* Configuration management
* Easy deployment
* Clear backend layering

## Why CognoDB?

The application is relationship-heavy, making a graph-oriented database appropriate for representing connections between developers, skills, projects, jobs, and companies.

## Why the Neo4j Java Driver?

The official driver provides direct graph database access from Java and supports parameterized Cypher queries.

---

# 🚀 Future Improvements

Potential future enhancements include:

* Authentication
* Developer profile editing
* Job application tracking
* Advanced recommendation scoring
* Skill gap analysis
* Job search filters
* Location-based recommendations
* Salary-based filtering
* Personalized recommendations
* Graph analytics
* Recommendation explanations
* Admin dashboard
* Resume-to-skill extraction
* AI-assisted career recommendations

---

# ⚠️ Known Limitations

The current version is a take-home assignment implementation.

Potential production improvements include:

* Authentication and authorization
* More extensive validation
* Larger datasets
* Pagination
* Caching
* Advanced recommendation algorithms
* Automated database migrations
* Production monitoring
* Automated CI/CD
* Comprehensive automated testing

---

# 📦 Repository

GitHub:

[https://github.com/saisudheer-18/SkillGraph](https://github.com/saisudheer-18/SkillGraph)

---


# 📄 Assignment Submission

This repository contains:

* Full application source code
* Backend
* Frontend
* Database schema
* Seed data
* Cypher queries
* Screenshots
* README
* Environment configuration instructions

The hosted application and demo recording should be added to this README before final submission.

---

## ⭐ SkillGraph

```text
Developers
     ↓
Skills
     ↓
Projects
     ↓
Technologies
     ↓
Jobs
     ↓
Companies
```

**A connected graph for smarter developer and job discovery.**

````
