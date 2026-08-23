import React from "react";
import "./ProjectList.css";

function ProjectList({ projects = [] }) {

  // ============================================================
  // NORMALIZE PROJECT ARRAY
  // ============================================================

  const projectList = Array.isArray(projects)
    ? projects
    : [];


  // ============================================================
  // GET PROJECT NAME
  // ============================================================

  const getProjectName = (project) => {

    if (typeof project === "string") {
      return project.trim();
    }

    if (!project || typeof project !== "object") {
      return "Unnamed Project";
    }

    const name =
      project.name ??
      project.projectName ??
      project.project_name ??
      project.title ??
      project.projectTitle ??
      project.project_title ??
      project.project ??
      "";

    const cleanName =
      String(name).trim();

    return cleanName || "Unnamed Project";
  };


  // ============================================================
  // GET PROJECT ID
  // ============================================================

  const getProjectId = (
    project,
    index
  ) => {

    if (
      project &&
      typeof project === "object"
    ) {

      return (
        project.projectId ??
        project.projectID ??
        project.project_id ??
        project.id ??
        `PROJ-${String(
          index + 1
        ).padStart(3, "0")}`
      );

    }

    return `PROJ-${String(
      index + 1
    ).padStart(3, "0")}`;
  };


  // ============================================================
  // GET DESCRIPTION
  // ============================================================

  const getProjectDescription = (
    project
  ) => {

    if (
      !project ||
      typeof project !== "object"
    ) {

      return "No project description available.";

    }


    const description =
      project.description ??
      project.projectDescription ??
      project.project_description ??
      project.details ??
      project.summary ??
      "";


    const cleanDescription =
      String(description).trim();


    return (
      cleanDescription ||
      "No project description available."
    );

  };


  // ============================================================
  // GET PROJECT TECHNOLOGIES
  // ============================================================

  const getProjectTechnologies = (
    project
  ) => {

    if (
      !project ||
      typeof project !== "object"
    ) {
      return [];
    }


    let technologies =
      project.technologies ??
      project.technology ??
      project.techStack ??
      project.tech ??
      [];


    // String:
    // "Java, React, MySQL"

    if (
      typeof technologies === "string"
    ) {

      technologies =
        technologies
          .split(",")
          .map(
            item =>
              item.trim()
          )
          .filter(Boolean);

    }


    if (
      !Array.isArray(
        technologies
      )
    ) {

      return [];

    }


    const result = [];


    technologies.forEach(
      technology => {

        let name = "";


        if (
          typeof technology ===
          "string"
        ) {

          name =
            technology.trim();

        } else if (
          technology &&
          typeof technology ===
            "object"
        ) {

          name =
            technology.name ??
            technology.technology ??
            technology.technologyName ??
            technology.title ??
            "";

          name =
            String(name).trim();

        }


        if (name) {

          const exists =
            result.some(
              item =>
                item.toLowerCase() ===
                name.toLowerCase()
            );


          if (!exists) {
            result.push(name);
          }

        }

      }
    );


    return result;

  };


  // ============================================================
  // EMPTY STATE
  // ============================================================

  if (
    projectList.length === 0
  ) {

    return (
      <section className="project-list">

        <div className="project-list-header">

          <div>

            <span className="project-section-label">
              EXPERIENCE
            </span>

            <h2>
              Projects
            </h2>

            <p>
              Projects connected to this
              developer through the knowledge graph.
            </p>

          </div>

        </div>


        <div className="project-list-empty">

          <div className="project-empty-icon">
            ◈
          </div>

          <h3>
            No Projects Found
          </h3>

          <p>
            No projects are currently
            connected to this developer.
          </p>

        </div>

      </section>
    );

  }


  // ============================================================
  // MAIN PROJECT SECTION
  // ============================================================

  return (
    <section className="project-list">


      {/* ======================================================
          HEADER
          ====================================================== */}

      <div className="project-list-header">

        <div>

          <span className="project-section-label">
            EXPERIENCE
          </span>

          <h2>
            Projects
          </h2>

          <p>
            Projects connected to this developer
            through the knowledge graph.
          </p>

        </div>


        <div className="project-count">

          <strong>
            {projectList.length}
          </strong>

          <span>
            {projectList.length === 1
              ? "Project"
              : "Projects"}
          </span>

        </div>

      </div>


      {/* ======================================================
          PROJECT GRID
          ====================================================== */}

      <div className="project-grid">

        {projectList.map(
          (
            project,
            index
          ) => {

            const projectId =
              getProjectId(
                project,
                index
              );


            const projectName =
              getProjectName(
                project
              );


            const description =
              getProjectDescription(
                project
              );


            const technologies =
              getProjectTechnologies(
                project
              );


            return (
              <article
                className="project-card"
                key={`${projectId}-${index}`}
              >


                {/* ==============================================
                    TOP
                    ============================================== */}

                <div className="project-card-top">

                  <span className="project-number">

                    {String(
                      index + 1
                    ).padStart(
                      2,
                      "0"
                    )}

                  </span>


                  <span className="project-id">

                    {projectId}

                  </span>

                </div>


                {/* ==============================================
                    ICON
                    ============================================== */}

                <div className="project-icon">
                  ◈
                </div>


                {/* ==============================================
                    CONTENT
                    ============================================== */}

                <div className="project-content">

                  <h3>
                    {projectName}
                  </h3>


                  <p>
                    {description}
                  </p>

                </div>


                {/* ==============================================
                    TECHNOLOGIES
                    ============================================== */}

                {technologies.length > 0 && (

                  <div className="project-technologies">

                    <span className="technology-label">
                      TECH STACK
                    </span>


                    <div className="technology-tags">

                      {technologies.map(
                        (
                          technology,
                          technologyIndex
                        ) => (

                          <span
                            className="technology-tag"
                            key={`${technology}-${technologyIndex}`}
                          >
                            {technology}
                          </span>

                        )
                      )}

                    </div>

                  </div>

                )}


                {/* ==============================================
                    FOOTER
                    ============================================== */}

                <div className="project-card-footer">

                  <span>
                    Connected Project
                  </span>


                  <span>
                    ✓
                  </span>

                </div>

              </article>
            );

          }
        )}

      </div>

    </section>
  );
}


export default ProjectList;