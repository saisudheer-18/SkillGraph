import {
  useCallback,
  useEffect,
  useState,
} from "react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import {
  getDeveloperById,
  getDeveloperSkills,
  getDeveloperProjects,
  getDeveloperTechnologies,
  getDeveloperRecommendations,
} from "../services/api";

import Navbar from "../components/Navbar";
import SkillGraph from "../components/SkillGraph";
import ProjectList from "../components/ProjectList";
import TechnologyList from "../components/TechnologyList";
import JobCard from "../components/JobCard";

import "./DeveloperDetails.css";


// ============================================================
// HELPERS
// ============================================================

const safeText = (
  value,
  fallback = ""
) => {
  if (
    value === null ||
    value === undefined
  ) {
    return fallback;
  }

  const result =
    String(value).trim();

  return result || fallback;
};


const safeArray = (
  value
) => {
  return Array.isArray(value)
    ? value
    : [];
};


const getInitials = (
  name = ""
) => {

  const cleanName =
    safeText(
      name,
      "Developer"
    );

  const initials =
    cleanName
      .split(/\s+/)
      .filter(Boolean)
      .map(
        (word) =>
          word.charAt(0)
      )
      .join("")
      .slice(0, 2)
      .toUpperCase();

  return initials || "DV";
};


// ============================================================
// COMPONENT
// ============================================================

function DeveloperDetails() {

  // ==========================================================
  // ROUTER
  // ==========================================================

  const {
    developerId,
  } = useParams();

  const navigate =
    useNavigate();


  // ==========================================================
  // STATE
  // ==========================================================

  const [
    developer,
    setDeveloper,
  ] = useState(null);

  const [
    skills,
    setSkills,
  ] = useState([]);

  const [
    projects,
    setProjects,
  ] = useState([]);

  const [
    technologies,
    setTechnologies,
  ] = useState([]);

  const [
    recommendations,
    setRecommendations,
  ] = useState([]);

  const [
    loading,
    setLoading,
  ] = useState(true);

  const [
    error,
    setError,
  ] = useState("");


  // ==========================================================
  // LOAD DATA
  // ==========================================================

  const loadDeveloperData =
    useCallback(
      async () => {

        if (!developerId) {

          setDeveloper(null);

          setSkills([]);

          setProjects([]);

          setTechnologies([]);

          setRecommendations([]);

          setError(
            "Developer ID is missing."
          );

          setLoading(false);

          return;
        }


        setLoading(true);

        setError("");


        try {

          const [
            developerData,
            skillsData,
            projectsData,
            technologiesData,
            recommendationsData,
          ] =
            await Promise.all([

              getDeveloperById(
                developerId
              ),

              getDeveloperSkills(
                developerId
              ),

              getDeveloperProjects(
                developerId
              ),

              getDeveloperTechnologies(
                developerId
              ),

              getDeveloperRecommendations(
                developerId
              ),

            ]);


          // ==================================================
          // DEVELOPER
          // ==================================================

          if (
            !developerData
          ) {

            throw new Error(
              "Developer not found."
            );

          }


          setDeveloper(
            developerData
          );


          // ==================================================
          // SKILLS
          // ==================================================

          setSkills(
            safeArray(
              skillsData
            )
          );


          // ==================================================
          // PROJECTS
          // ==================================================

          setProjects(
            safeArray(
              projectsData
            )
          );


          // ==================================================
          // TECHNOLOGIES
          // ==================================================

          setTechnologies(
            safeArray(
              technologiesData
            )
          );


          // ==================================================
          // RECOMMENDATIONS
          // ==================================================

          setRecommendations(
            safeArray(
              recommendationsData
            )
          );


        } catch (
          err
        ) {

          console.error(
            "Developer profile error:",
            err
          );


          setDeveloper(null);

          setSkills([]);

          setProjects([]);

          setTechnologies([]);

          setRecommendations([]);


          setError(
            safeText(
              err?.message,
              "Unable to load the developer profile."
            )
          );


        } finally {

          setLoading(false);

        }

      },
      [
        developerId,
      ]
    );


  // ==========================================================
  // INITIAL LOAD
  // ==========================================================

  useEffect(() => {

    let mounted =
      true;


    const load =
      async () => {

        if (!mounted) {
          return;
        }

        await loadDeveloperData();

      };


    load();


    return () => {

      mounted = false;

    };

  }, [
    loadDeveloperData,
  ]);


  // ==========================================================
  // SKILL HELPERS
  // ==========================================================

  const getSkillName =
    (skill) => {

      if (
        typeof skill ===
        "string"
      ) {
        return skill;
      }

      return safeText(
        skill?.skill ??
          skill?.skillName ??
          skill?.name,
        "Skill"
      );

    };


  const getSkillCategory =
    (skill) => {

      if (
        typeof skill ===
        "string"
      ) {
        return "Technical Skill";
      }

      return safeText(
        skill?.category,
        "Technical Skill"
      );

    };


  // ==========================================================
  // LOADING
  // ==========================================================

  if (loading) {

    return (
      <>
        <Navbar />

        <div className="profile-loading">

          <div className="profile-spinner"></div>

          <h3>
            Loading Developer Profile
          </h3>

          <p>
            Fetching connected graph data...
          </p>

        </div>
      </>
    );

  }


  // ==========================================================
  // ERROR
  // ==========================================================

  if (
    error ||
    !developer
  ) {

    return (
      <>
        <Navbar />

        <div className="profile-error">

          <div className="profile-error-icon">
            !
          </div>

          <h2>
            Developer Not Found
          </h2>

          <p>
            {error ||
              "The requested developer could not be found."}
          </p>

          <div className="profile-error-actions">

            <button
              type="button"
              onClick={() =>
                navigate("/")
              }
            >
              ← Back to Developers
            </button>

            <button
              type="button"
              className="secondary-error-button"
              onClick={
                loadDeveloperData
              }
            >
              Try Again
            </button>

          </div>

        </div>
      </>
    );

  }


  // ==========================================================
  // EXPERIENCE
  // ==========================================================

  const experience =
    Number(
      developer?.experienceYears ??
        developer?.experience ??
        0
    );


  // ==========================================================
  // MAIN UI
  // ==========================================================

  return (
    <>
      <Navbar />

      <div className="developer-profile">


        {/* ====================================================
            HERO
            ==================================================== */}

        <section className="profile-hero">

          <div className="profile-container">

            <div className="profile-hero-card">


              {/* AVATAR */}

              <div className="profile-avatar">

                {getInitials(
                  developer?.name
                )}

              </div>


              {/* INFORMATION */}

              <div className="profile-main-info">

                <span className="profile-id">

                  {safeText(
                    developer?.developerId ??
                      developer?.id,
                    developerId
                  )}

                </span>


                <h1>

                  {safeText(
                    developer?.name,
                    "Developer"
                  )}

                </h1>


                <div className="profile-meta">

                  <span>

                    📍{" "}

                    {safeText(
                      developer?.location,
                      "Location not specified"
                    )}

                  </span>


                  <span>

                    ✦{" "}

                    {experience}{" "}

                    {experience === 1
                      ? "Year"
                      : "Years"}{" "}

                    Experience

                  </span>

                </div>


                <p className="profile-email">

                  {safeText(
                    developer?.email,
                    "Email not available"
                  )}

                </p>

              </div>


              {/* CONNECTION */}

              <div className="profile-connection">

                <span className="connection-dot"></span>

                <span>
                  Graph Connected
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* ====================================================
            MAIN CONTENT
            ==================================================== */}

        <main className="profile-container">


          {/* ==================================================
              SKILLS
              ================================================== */}

          <section className="profile-section">

            <div className="profile-section-header">

              <div>

                <span className="section-label">
                  CAPABILITIES
                </span>

                <h2>
                  Skills
                </h2>

                <p>
                  Skills directly connected
                  to this developer.
                </p>

              </div>


              <div className="section-count">

                <strong>
                  {skills.length}
                </strong>

                <span>
                  {skills.length === 1
                    ? "Skill"
                    : "Skills"}
                </span>

              </div>

            </div>


            {skills.length > 0 ? (

              <div className="skills-grid">

                {skills.map(
                  (
                    skill,
                    index
                  ) => (

                    <article
                      className="skill-card"
                      key={
                        skill?.skillId ||
                        skill?.id ||
                        `skill-${index}`
                      }
                    >

                      <div className="skill-icon">
                        ✦
                      </div>

                      <div>

                        <h3>

                          {getSkillName(
                            skill
                          )}

                        </h3>

                        <p>

                          {getSkillCategory(
                            skill
                          )}

                        </p>

                      </div>

                    </article>

                  )
                )}

              </div>

            ) : (

              <div className="section-empty">
                No skills found.
              </div>

            )}

          </section>


          {/* ==================================================
              PROJECTS
              ================================================== */}

          <section className="profile-section">

            <ProjectList
              projects={
                projects
              }
            />

          </section>


          {/* ==================================================
              TECHNOLOGIES
              ================================================== */}

          <section className="profile-section">

            <TechnologyList
              technologies={
                technologies
              }
            />

          </section>


          {/* ==================================================
              KNOWLEDGE GRAPH
              ================================================== */}

          <section className="profile-section">

            <SkillGraph
              developer={
                developer
              }

              skills={
                skills
              }

              projects={
                projects
              }

              technologies={
                technologies
              }

              recommendations={
                recommendations
              }
            />

          </section>


          {/* ==================================================
              RECOMMENDED JOBS
              ================================================== */}

          <section className="profile-section">

            <div className="profile-section-header">

              <div>

                <span className="section-label">
                  GRAPH MATCHING
                </span>

                <h2>
                  Recommended Jobs
                </h2>

                <p>
                  Jobs matched using this
                  developer's connected skills
                  and technologies.
                </p>

              </div>


              <div className="section-count">

                <strong>
                  {recommendations.length}
                </strong>

                <span>
                  {recommendations.length === 1
                    ? "Job"
                    : "Jobs"}
                </span>

              </div>

            </div>


            {recommendations.length > 0 ? (

              <div className="jobs-grid">

                {recommendations.map(
                  (
                    job,
                    index
                  ) => (

                    <JobCard
                      key={
                        job?.jobId ||
                        job?.id ||
                        `job-${index}`
                      }

                      job={
                        job
                      }

                      index={
                        index
                      }

                    />

                  )
                )}

              </div>

            ) : (

              <div className="no-jobs">

                <span>
                  ✦
                </span>

                <h3>
                  No recommendations yet
                </h3>

                <p>
                  No matching jobs were found
                  for this developer.
                </p>

              </div>

            )}

          </section>


          {/* ==================================================
              FOOTER
              ================================================== */}

          <div className="profile-footer-action">

            <button
              type="button"
              onClick={() =>
                navigate("/")
              }
            >
              ← Explore Other Developers
            </button>

          </div>


        </main>

      </div>
    </>
  );
}


export default DeveloperDetails;