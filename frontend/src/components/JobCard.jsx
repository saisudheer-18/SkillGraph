import React from "react";
import { useNavigate } from "react-router-dom";
import "./JobCard.css";

function JobCard({ job }) {
  const navigate = useNavigate();

  if (!job) {
    return null;
  }

  const jobId =
    job.jobId ||
    job.id ||
    job.job_id ||
    "";

  const title =
    job.jobTitle ||
    job.title ||
    job.job_title ||
    "Job Opportunity";

  const company =
    job.companyName ||
    job.company ||
    job.company_name ||
    "Company Not Available";

  const location =
    job.location ||
    job.jobLocation ||
    "Location not specified";

  const experience =
    job.experience ||
    job.experienceRange ||
    job.experience_range ||
    "";

  const matchingSkills = Array.isArray(job.matchingSkills)
    ? job.matchingSkills
    : Array.isArray(job.matching_skills)
      ? job.matching_skills
      : [];

  const matchingSkillCount =
    job.matchingSkillCount !== undefined &&
    job.matchingSkillCount !== null
      ? Number(job.matchingSkillCount)
      : matchingSkills.length;

  const handleViewOpportunity = () => {
    if (!jobId) {
      console.error("Cannot open job: missing job ID", job);
      return;
    }

    navigate(`/jobs/${encodeURIComponent(jobId)}`, {
      state: {
        job,
      },
    });
  };

  return (
    <article className="job-card">

      {/* ================= HEADER ================= */}
      <div className="job-card-header">

        <div className="job-icon">
          💼
        </div>

        <div className="job-header-right">

          <span className="job-recommended">
            Recommended
          </span>

          {jobId && (
            <span className="job-id">
              {jobId}
            </span>
          )}

        </div>

      </div>

      {/* ================= JOB CONTENT ================= */}
      <div className="job-card-content">

        <h3 className="job-title">
          {title}
        </h3>

        <div className="job-company">
          <span className="job-meta-icon">
            ◈
          </span>

          <span>{company}</span>
        </div>

        <div className="job-location">
          <span className="job-meta-icon">
            📍
          </span>

          <span>{location}</span>
        </div>

        {experience && (
          <div className="job-experience">
            <span className="job-meta-icon">
              ✦
            </span>

            <span>{experience}</span>
          </div>
        )}

        {/* ================= MATCHING SKILLS ================= */}
        <div className="matching-skills-section">

          <div className="matching-skills-label">
            Matching Skills
          </div>

          {matchingSkills.length > 0 ? (
            <div className="matching-skills-list">

              {matchingSkills.map((skill, index) => {

                const skillName =
                  typeof skill === "string"
                    ? skill
                    : skill?.name ||
                      skill?.skillName ||
                      skill?.skill ||
                      "Skill";

                return (
                  <span
                    className="matching-skill"
                    key={`${skillName}-${index}`}
                  >
                    {skillName}
                  </span>
                );
              })}

            </div>
          ) : (
            <span className="no-matching-skills">
              No matching skills available
            </span>
          )}

        </div>

      </div>

      {/* ================= FOOTER ================= */}
      <div className="job-card-footer">

        <div className="match-info">

          <strong>
            {matchingSkillCount}
          </strong>

          <span>
            {matchingSkillCount === 1
              ? "Matching Skill"
              : "Matching Skills"}
          </span>

          <span className="match-check">
            ✓
          </span>

        </div>

        <button
          type="button"
          className="view-opportunity-btn"
          onClick={handleViewOpportunity}
          disabled={!jobId}
        >
          <span>
            View Opportunity
          </span>

          <span className="view-arrow">
            →
          </span>
        </button>

      </div>

    </article>
  );
}

export default JobCard;