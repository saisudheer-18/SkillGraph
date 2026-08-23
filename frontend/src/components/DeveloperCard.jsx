import React from "react";
import "./DeveloperCard.css";

function DeveloperCard({
  developer,
  onViewProfile,
}) {
  if (!developer) {
    return null;
  }

  const {
    developerId,
    name,
    location,
    email,
    experienceYears,
  } = developer;


  // ============================================================
  // GET INITIALS
  // ============================================================

  const getInitials = (value = "") => {
    return value
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) =>
        word.charAt(0)
      )
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };


  // ============================================================
  // EXPERIENCE
  // ============================================================

  const experienceText =
    experienceYears === undefined ||
    experienceYears === null
      ? "Experience not available"
      : `${experienceYears} ${
          experienceYears === 1
            ? "Year"
            : "Years"
        } Experience`;


  // ============================================================
  // HANDLE PROFILE
  // ============================================================

  const handleProfileClick = () => {
    if (
      typeof onViewProfile ===
      "function"
    ) {
      onViewProfile(developerId);
    }
  };


  // ============================================================
  // CARD
  // ============================================================

  return (
    <article className="developer-card">

      {/* ======================================================
          TOP SECTION
          ====================================================== */}

      <div className="developer-card-top">

        <div className="developer-avatar">
          {getInitials(name)}
        </div>


        <div className="developer-availability">

          <span className="availability-dot"></span>

          Available

        </div>

      </div>


      {/* ======================================================
          DEVELOPER INFORMATION
          ====================================================== */}

      <div className="developer-card-info">

        <span className="developer-card-id">
          {developerId}
        </span>


        <h3 className="developer-card-name">
          {name || "Unknown Developer"}
        </h3>


        <div className="developer-card-location">

          <span className="location-icon">
            📍
          </span>

          <span>
            {location || "Location not available"}
          </span>

        </div>

      </div>


      {/* ======================================================
          DETAILS
          ====================================================== */}

      <div className="developer-card-details">

        {/* EXPERIENCE */}

        <div className="developer-detail">

          <div className="detail-icon experience-icon">
            ✦
          </div>

          <div className="detail-content">

            <span className="detail-label">
              Experience
            </span>

            <strong>
              {experienceText}
            </strong>

          </div>

        </div>


        {/* EMAIL */}

        <div className="developer-detail">

          <div className="detail-icon email-icon">
            @
          </div>

          <div className="detail-content">

            <span className="detail-label">
              Email
            </span>

            <strong
              className="developer-email"
              title={email}
            >
              {email || "Email not available"}
            </strong>

          </div>

        </div>

      </div>


      {/* ======================================================
          PROFILE BUTTON
          ====================================================== */}

      <button
        type="button"
        className="developer-profile-button"
        onClick={handleProfileClick}
      >

        <span>
          View Developer Profile
        </span>

        <span className="profile-arrow">
          →
        </span>

      </button>

    </article>
  );
}


export default DeveloperCard;