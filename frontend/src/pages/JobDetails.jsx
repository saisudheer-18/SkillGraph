import React from "react";
import {
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";

import Navbar from "../components/Navbar";

import "./JobDetails.css";

function JobDetails() {
  const { jobId } = useParams();

  const navigate = useNavigate();

  const location = useLocation();

  const job = location.state?.job || null;

  const title =
    job?.jobTitle ||
    job?.title ||
    job?.job_title ||
    "Job Opportunity";

  const company =
    job?.companyName ||
    job?.company ||
    job?.company_name ||
    "Company Not Available";

  const jobLocation =
    job?.location ||
    job?.jobLocation ||
    "Location not specified";

  const experience =
    job?.experience ||
    job?.experienceRange ||
    job?.experience_range ||
    "";

  const matchingSkills =
    Array.isArray(job?.matchingSkills)
      ? job.matchingSkills
      : [];

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <>
      <Navbar />

      <main className="job-details-page">

        <div className="job-details-container">

          {/* BACK */}
          <button
            type="button"
            className="job-back-btn"
            onClick={handleBack}
          >
            ← Back to Recommendations
          </button>

          {/* HEADER */}
          <section className="job-details-card">

            <div className="job-details-top">

              <div className="job-details-icon">
                💼
              </div>

              <div>
                <span className="job-details-label">
                  JOB OPPORTUNITY
                </span>

                <span className="job-details-id">
                  {jobId}
                </span>
              </div>

            </div>

            <h1 className="job-details-title">
              {title}
            </h1>

            <div className="job-details-company">
              ◈ {company}
            </div>

            <div className="job-details-meta">

              <span>
                📍 {jobLocation}
              </span>

              {experience && (
                <span>
                  ✦ {experience}
                </span>
              )}

            </div>

            {/* MATCH */}
            {matchingSkills.length > 0 && (
              <div className="job-details-match">

                <h2>
                  Graph Match
                </h2>

                <p>
                  This opportunity matches the developer
                  through connected skills in the knowledge graph.
                </p>

                <div className="job-details-skills">

                  {matchingSkills.map(
                    (skill, index) => {

                      const name =
                        typeof skill === "string"
                          ? skill
                          : skill?.name ||
                            skill?.skillName ||
                            skill?.skill ||
                            "Skill";

                      return (
                        <span
                          key={`${name}-${index}`}
                          className="job-details-skill"
                        >
                          {name}
                        </span>
                      );
                    }
                  )}

                </div>

              </div>
            )}

            {/* CONNECTION */}
            <div className="job-graph-path">

              <div className="path-node">
                Developer
              </div>

              <span>→</span>

              <div className="path-node">
                Skill
              </div>

              <span>→</span>

              <div className="path-node">
                Job
              </div>

              <span>→</span>

              <div className="path-node">
                Company
              </div>

            </div>

          </section>

        </div>

      </main>
    </>
  );
}

export default JobDetails;