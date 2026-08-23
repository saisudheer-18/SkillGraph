import React from "react";
import "./TechnologyList.css";

function TechnologyList({
  technologies = [],
}) {

  const list = Array.isArray(
    technologies
  )
    ? technologies
    : [];


  const unique = [];

  const seen = new Set();


  list.forEach(
    (technology) => {

      const name =
        typeof technology === "string"
          ? technology
          : technology?.name ||
            technology?.technology ||
            "";


      const cleanName =
        String(name).trim();


      if (!cleanName) {
        return;
      }


      const key =
        cleanName.toLowerCase();


      if (!seen.has(key)) {

        seen.add(key);

        unique.push({
          ...(
            typeof technology === "object"
              ? technology
              : {}
          ),

          name: cleanName,
        });

      }

    }
  );


  if (unique.length === 0) {

    return (
      <section className="technology-list">

        <div className="technology-list-header">

          <div>

            <span className="technology-section-label">
              TECH STACK
            </span>

            <h2>
              Technologies
            </h2>

            <p>
              Technologies connected through
              the knowledge graph.
            </p>

          </div>

        </div>


        <div className="technology-empty">

          <div className="technology-empty-icon">
            ⚙
          </div>

          <h3>
            No Technologies Found
          </h3>

          <p>
            No technologies are currently
            connected to this developer.
          </p>

        </div>

      </section>
    );
  }


  return (
    <section className="technology-list">

      {/* HEADER */}

      <div className="technology-list-header">

        <div>

          <span className="technology-section-label">
            TECH STACK
          </span>

          <h2>
            Technologies
          </h2>

          <p>
            Technologies connected through
            the developer's projects and
            knowledge graph.
          </p>

        </div>


        <div className="technology-count">

          <strong>
            {unique.length}
          </strong>

          <span>
            {unique.length === 1
              ? "Technology"
              : "Technologies"}
          </span>

        </div>

      </div>


      {/* GRID */}

      <div className="technology-grid">

        {unique.map(
          (technology, index) => (

            <article
              className="technology-card"
              key={
                technology.technologyId ||
                technology.id ||
                `${technology.name}-${index}`
              }
            >

              <div className="technology-card-top">

                <div className="technology-icon">
                  ⚙
                </div>

                <span className="technology-number">
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </span>

              </div>


              <h3>
                {technology.name}
              </h3>


              <span className="technology-category">

                {technology.type ||
                  "Technology"}

              </span>


              <div className="technology-card-footer">

                <span>
                  Graph Connected
                </span>

                <span className="technology-status">
                  ✓
                </span>

              </div>

            </article>

          )
        )}

      </div>

    </section>
  );
}


export default TechnologyList;