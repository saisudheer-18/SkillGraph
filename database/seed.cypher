// =========================================================
// SkillGraph - Seed Data
// =========================================================

// ---------------------------------------------------------
// 1. Skills
// ---------------------------------------------------------

CREATE
    (java:Skill {
        id: 'SK001',
        name: 'Java',
        category: 'Programming Language'
    }),
    (springBoot:Skill {
        id: 'SK002',
        name: 'Spring Boot',
        category: 'Backend Framework'
    }),
    (react:Skill {
        id: 'SK003',
        name: 'React',
        category: 'Frontend Framework'
    }),
    (javascript:Skill {
        id: 'SK004',
        name: 'JavaScript',
        category: 'Programming Language'
    }),
    (sql:Skill {
        id: 'SK005',
        name: 'SQL',
        category: 'Database'
    }),
    (mysql:Skill {
        id: 'SK006',
        name: 'MySQL',
        category: 'Database'
    }),
    (docker:Skill {
        id: 'SK007',
        name: 'Docker',
        category: 'DevOps'
    }),
    (git:Skill {
        id: 'SK008',
        name: 'Git',
        category: 'Development Tool'
    }),
    (restApi:Skill {
        id: 'SK009',
        name: 'REST APIs',
        category: 'Backend'
    }),
    (aws:Skill {
        id: 'SK010',
        name: 'AWS',
        category: 'Cloud'
    });


// ---------------------------------------------------------
// 2. Technologies
// ---------------------------------------------------------

CREATE
    (spring:Technology {
        id: 'TECH001',
        name: 'Spring',
        type: 'Backend Framework'
    }),
    (reactTech:Technology {
        id: 'TECH002',
        name: 'React.js',
        type: 'Frontend Library'
    }),
    (node:Technology {
        id: 'TECH003',
        name: 'Node.js',
        type: 'Runtime'
    }),
    (mysqlTech:Technology {
        id: 'TECH004',
        name: 'MySQL',
        type: 'Database'
    }),
    (dockerTech:Technology {
        id: 'TECH005',
        name: 'Docker',
        type: 'Containerization'
    }),
    (awsTech:Technology {
        id: 'TECH006',
        name: 'Amazon Web Services',
        type: 'Cloud Platform'
    }),
    (gitTech:Technology {
        id: 'TECH007',
        name: 'Git',
        type: 'Version Control'
    });


// ---------------------------------------------------------
// 3. Companies
// ---------------------------------------------------------

CREATE
    (techNova:Company {
        id: 'COMP001',
        name: 'TechNova Solutions',
        industry: 'Software',
        location: 'Hyderabad'
    }),
    (cloudMatrix:Company {
        id: 'COMP002',
        name: 'CloudMatrix Technologies',
        industry: 'Cloud Computing',
        location: 'Bengaluru'
    }),
    (dataSphere:Company {
        id: 'COMP003',
        name: 'DataSphere Labs',
        industry: 'Data Technology',
        location: 'Pune'
    }),
    (innovateHub:Company {
        id: 'COMP004',
        name: 'InnovateHub Systems',
        industry: 'Enterprise Software',
        location: 'Hyderabad'
    }),
    (nextGen:Company {
        id: 'COMP005',
        name: 'NextGen Digital',
        industry: 'Digital Solutions',
        location: 'Chennai'
    });


// ---------------------------------------------------------
// 4. Jobs
// ---------------------------------------------------------

CREATE
    (javaFullStack:Job {
        id: 'JOB001',
        title: 'Java Full Stack Developer',
        location: 'Hyderabad',
        experience: '0-2 years',
        employmentType: 'Full Time'
    }),
    (springDeveloper:Job {
        id: 'JOB002',
        title: 'Spring Boot Developer',
        location: 'Bengaluru',
        experience: '1-3 years',
        employmentType: 'Full Time'
    }),
    (frontendDeveloper:Job {
        id: 'JOB003',
        title: 'React Frontend Developer',
        location: 'Hyderabad',
        experience: '0-2 years',
        employmentType: 'Full Time'
    }),
    (backendDeveloper:Job {
        id: 'JOB004',
        title: 'Java Backend Developer',
        location: 'Pune',
        experience: '0-2 years',
        employmentType: 'Full Time'
    }),
    (cloudDeveloper:Job {
        id: 'JOB005',
        title: 'Cloud Application Developer',
        location: 'Bengaluru',
        experience: '1-3 years',
        employmentType: 'Full Time'
    }),
    (fullStackEngineer:Job {
        id: 'JOB006',
        title: 'Full Stack Software Engineer',
        location: 'Chennai',
        experience: '0-2 years',
        employmentType: 'Full Time'
    });


// ---------------------------------------------------------
// 5. Developers
// ---------------------------------------------------------

CREATE
    (sai:Developer {
        id: 'DEV001',
        name: 'Sai Kumar',
        email: 'sai.kumar@example.com',
        experienceYears: 1,
        location: 'Hyderabad'
    }),
    (rahul:Developer {
        id: 'DEV002',
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        experienceYears: 2,
        location: 'Bengaluru'
    }),
    (ananya:Developer {
        id: 'DEV003',
        name: 'Ananya Reddy',
        email: 'ananya.reddy@example.com',
        experienceYears: 1,
        location: 'Hyderabad'
    }),
    (vikram:Developer {
        id: 'DEV004',
        name: 'Vikram Singh',
        email: 'vikram.singh@example.com',
        experienceYears: 3,
        location: 'Pune'
    }),
    (priya:Developer {
        id: 'DEV005',
        name: 'Priya Nair',
        email: 'priya.nair@example.com',
        experienceYears: 2,
        location: 'Chennai'
    });


// ---------------------------------------------------------
// 6. Projects
// ---------------------------------------------------------

CREATE
    (healthPlatform:Project {
        id: 'PROJ001',
        name: 'Women Health Support Platform',
        description: 'A web platform for health education and support.'
    }),
    (expenseTracker:Project {
        id: 'PROJ002',
        name: 'Expense Tracker',
        description: 'A web application for tracking personal expenses.'
    }),
    (ecommerce:Project {
        id: 'PROJ003',
        name: 'E-Commerce Platform',
        description: 'An online shopping platform with product and order management.'
    }),
    (banking:Project {
        id: 'PROJ004',
        name: 'Digital Banking Platform',
        description: 'A backend platform for digital banking services.'
    }),
    (cloudMonitor:Project {
        id: 'PROJ005',
        name: 'Cloud Monitoring Dashboard',
        description: 'A dashboard for monitoring cloud application metrics.'
    });


// ---------------------------------------------------------
// 7. Developer → Skill relationships
// ---------------------------------------------------------

CREATE
    (sai)-[:HAS_SKILL]->(java),
    (sai)-[:HAS_SKILL]->(springBoot),
    (sai)-[:HAS_SKILL]->(react),
    (sai)-[:HAS_SKILL]->(javascript),
    (sai)-[:HAS_SKILL]->(sql),
    (sai)-[:HAS_SKILL]->(mysql),
    (sai)-[:HAS_SKILL]->(git),

    (rahul)-[:HAS_SKILL]->(java),
    (rahul)-[:HAS_SKILL]->(springBoot),
    (rahul)-[:HAS_SKILL]->(sql),
    (rahul)-[:HAS_SKILL]->(docker),
    (rahul)-[:HAS_SKILL]->(aws),
    (rahul)-[:HAS_SKILL]->(git),

    (ananya)-[:HAS_SKILL]->(react),
    (ananya)-[:HAS_SKILL]->(javascript),
    (ananya)-[:HAS_SKILL]->(sql),
    (ananya)-[:HAS_SKILL]->(git),

    (vikram)-[:HAS_SKILL]->(java),
    (vikram)-[:HAS_SKILL]->(springBoot),
    (vikram)-[:HAS_SKILL]->(restApi),
    (vikram)-[:HAS_SKILL]->(sql),
    (vikram)-[:HAS_SKILL]->(docker),

    (priya)-[:HAS_SKILL]->(java),
    (priya)-[:HAS_SKILL]->(react),
    (priya)-[:HAS_SKILL]->(javascript),
    (priya)-[:HAS_SKILL]->(restApi),
    (priya)-[:HAS_SKILL]->(git);


// ---------------------------------------------------------
// 8. Developer → Project relationships
// ---------------------------------------------------------

CREATE
    (sai)-[:BUILT]->(healthPlatform),
    (sai)-[:BUILT]->(expenseTracker),

    (rahul)-[:BUILT]->(banking),

    (ananya)-[:BUILT]->(ecommerce),

    (vikram)-[:BUILT]->(banking),

    (priya)-[:BUILT]->(cloudMonitor);


// ---------------------------------------------------------
// 9. Project → Technology relationships
// ---------------------------------------------------------

CREATE
    (healthPlatform)-[:USES]->(spring),
    (healthPlatform)-[:USES]->(reactTech),
    (healthPlatform)-[:USES]->(mysqlTech),
    (healthPlatform)-[:USES]->(gitTech),

    (expenseTracker)-[:USES]->(reactTech),
    (expenseTracker)-[:USES]->(node),
    (expenseTracker)-[:USES]->(mysqlTech),

    (ecommerce)-[:USES]->(reactTech),
    (ecommerce)-[:USES]->(node),
    (ecommerce)-[:USES]->(mysqlTech),

    (banking)-[:USES]->(spring),
    (banking)-[:USES]->(mysqlTech),
    (banking)-[:USES]->(dockerTech),

    (cloudMonitor)-[:USES]->(spring),
    (cloudMonitor)-[:USES]->(awsTech),
    (cloudMonitor)-[:USES]->(dockerTech);


// ---------------------------------------------------------
// 10. Technology → Skill relationships
// ---------------------------------------------------------

CREATE
    (spring)-[:RELATED_TO]->(springBoot),
    (spring)-[:RELATED_TO]->(java),
    (reactTech)-[:RELATED_TO]->(react),
    (reactTech)-[:RELATED_TO]->(javascript),
    (node)-[:RELATED_TO]->(javascript),
    (mysqlTech)-[:RELATED_TO]->(mysql),
    (mysqlTech)-[:RELATED_TO]->(sql),
    (dockerTech)-[:RELATED_TO]->(docker),
    (awsTech)-[:RELATED_TO]->(aws),
    (gitTech)-[:RELATED_TO]->(git);


// ---------------------------------------------------------
// 11. Developer → Company relationships
// ---------------------------------------------------------

CREATE
    (sai)-[:WORKED_AT {
        role: 'Junior Full Stack Developer',
        years: 1
    }]->(techNova),

    (rahul)-[:WORKED_AT {
        role: 'Backend Developer',
        years: 2
    }]->(cloudMatrix),

    (ananya)-[:WORKED_AT {
        role: 'Frontend Developer',
        years: 1
    }]->(innovateHub),

    (vikram)-[:WORKED_AT {
        role: 'Java Developer',
        years: 3
    }]->(dataSphere),

    (priya)-[:WORKED_AT {
        role: 'Software Developer',
        years: 2
    }]->(nextGen);


// ---------------------------------------------------------
// 12. Company → Job relationships
// ---------------------------------------------------------

CREATE
    (techNova)-[:OFFERS]->(javaFullStack),
    (cloudMatrix)-[:OFFERS]->(springDeveloper),
    (innovateHub)-[:OFFERS]->(frontendDeveloper),
    (dataSphere)-[:OFFERS]->(backendDeveloper),
    (cloudMatrix)-[:OFFERS]->(cloudDeveloper),
    (nextGen)-[:OFFERS]->(fullStackEngineer);


// ---------------------------------------------------------
// 13. Job → Skill requirements
// ---------------------------------------------------------

CREATE
    (javaFullStack)-[:REQUIRES]->(java),
    (javaFullStack)-[:REQUIRES]->(springBoot),
    (javaFullStack)-[:REQUIRES]->(react),
    (javaFullStack)-[:REQUIRES]->(sql),
    (javaFullStack)-[:REQUIRES]->(git),

    (springDeveloper)-[:REQUIRES]->(java),
    (springDeveloper)-[:REQUIRES]->(springBoot),
    (springDeveloper)-[:REQUIRES]->(sql),
    (springDeveloper)-[:REQUIRES]->(restApi),

    (frontendDeveloper)-[:REQUIRES]->(react),
    (frontendDeveloper)-[:REQUIRES]->(javascript),
    (frontendDeveloper)-[:REQUIRES]->(git),

    (backendDeveloper)-[:REQUIRES]->(java),
    (backendDeveloper)-[:REQUIRES]->(springBoot),
    (backendDeveloper)-[:REQUIRES]->(sql),
    (backendDeveloper)-[:REQUIRES]->(docker),

    (cloudDeveloper)-[:REQUIRES]->(java),
    (cloudDeveloper)-[:REQUIRES]->(springBoot),
    (cloudDeveloper)-[:REQUIRES]->(docker),
    (cloudDeveloper)-[:REQUIRES]->(aws),

    (fullStackEngineer)-[:REQUIRES]->(java),
    (fullStackEngineer)-[:REQUIRES]->(react),
    (fullStackEngineer)-[:REQUIRES]->(javascript),
    (fullStackEngineer)-[:REQUIRES]->(sql),
    (fullStackEngineer)-[:REQUIRES]->(restApi);