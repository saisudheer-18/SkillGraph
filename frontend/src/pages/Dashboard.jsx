import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllDevelopers } from "../services/api";

import Navbar from "../components/Navbar";
import DeveloperCard from "../components/DeveloperCard";

import "./Dashboard.css";


function Dashboard() {
  const navigate = useNavigate();


  // ============================================================
  // STATE
  // ============================================================

  const [developers, setDevelopers] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");


  // ============================================================
  // LOAD DEVELOPERS
  // ============================================================

  useEffect(() => {
    loadDevelopers();
  }, []);


  const loadDevelopers = async () => {
    try {
      setLoading(true);

      setError("");

      const data = await getAllDevelopers();

      if (Array.isArray(data)) {
        setDevelopers(data);
      } else {
        setDevelopers([]);
      }
    } catch (err) {
      console.error(
        "Failed to load developers:",
        err
      );

      setError(
        "Unable to connect to the SkillGraph backend. Make sure Spring Boot is running on port 8080."
      );
    } finally {
      setLoading(false);
    }
  };


  // ============================================================
  // SEARCH DEVELOPERS
  // ============================================================

  const filteredDevelopers = useMemo(() => {
    const searchValue =
      search.toLowerCase().trim();


    if (!searchValue) {
      return developers;
    }


    return developers.filter(
      (developer) => {
        return [
          developer.name,
          developer.location,
          developer.email,
          developer.developerId,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value)
              .toLowerCase()
              .includes(searchValue)
          );
      }
    );
  }, [
    developers,
    search,
  ]);


  // ============================================================
  // OPEN DEVELOPER PROFILE
  // ============================================================

  const openDeveloperProfile = (
    developerId
  ) => {
    if (!developerId) {
      return;
    }

    navigate(
      `/developers/${developerId}`
    );
  };


  // ============================================================
  // CLEAR SEARCH
  // ============================================================

  const clearSearch = () => {
    setSearch("");
  };


  // ============================================================
  // LOADING STATE
  // ============================================================

  if (loading) {
    return (
      <>
        <Navbar />

        <div className="dashboard-page">

          <div className="dashboard-container">

            <div className="loading-state">

              <div className="loading-spinner"></div>

              <h3>
                Loading SkillGraph
              </h3>

              <p>
                Connecting to your
                developer graph...
              </p>

            </div>

          </div>

        </div>
      </>
    );
  }


  // ============================================================
  // ERROR STATE
  // ============================================================

  if (error) {
    return (
      <>
        <Navbar />

        <div className="dashboard-page">

          <div className="dashboard-container">

            <div className="error-state">

              <div className="error-icon">
                !
              </div>

              <h2>
                Backend Connection Failed
              </h2>

              <p>
                {error}
              </p>

              <button
                type="button"
                className="retry-button"
                onClick={loadDevelopers}
              >
                Try Again
              </button>

            </div>

          </div>

        </div>
      </>
    );
  }


  // ============================================================
  // DASHBOARD
  // ============================================================

  return (
    <>
      {/* ========================================================
          NAVBAR
          ======================================================== */}

      <Navbar />


      <div className="dashboard-page">


        {/* ======================================================
            HERO
            ====================================================== */}

        <section className="dashboard-hero">

          <div className="hero-glow hero-glow-one"></div>

          <div className="hero-glow hero-glow-two"></div>


          <div className="dashboard-container hero-content">


            {/* CONNECTION BADGE */}

            <div className="hero-badge">

              <span className="status-dot"></span>

              CognoDB Connected

            </div>


            {/* HEADING */}

            <h1>

              Welcome to{" "}

              <span>
                SkillGraph
              </span>

            </h1>


            {/* DESCRIPTION */}

            <p>

              Explore developers, skills,
              projects, technologies, and
              intelligent job recommendations
              through your connected knowledge
              graph.

            </p>


            {/* HERO STATS */}

            <div className="hero-actions">


              <div className="hero-stat">

                <strong>
                  {developers.length}
                </strong>

                <span>
                  Developers
                </span>

              </div>


              <div className="hero-divider"></div>


              <div className="hero-stat">

                <strong>
                  Graph
                </strong>

                <span>
                  Powered
                </span>

              </div>


              <div className="hero-divider"></div>


              <div className="hero-stat">

                <strong>
                  Live
                </strong>

                <span>
                  API Data
                </span>

              </div>


            </div>

          </div>

        </section>


        {/* ======================================================
            MAIN CONTENT
            ====================================================== */}

        <main className="dashboard-container dashboard-main">


          {/* ====================================================
              SECTION HEADER
              ==================================================== */}

          <div className="section-header">

            <div>

              <span className="section-label">
                DEVELOPER NETWORK
              </span>

              <h2>
                Explore Developers
              </h2>

              <p>
                Discover profiles and explore
                their connected skill graphs.
              </p>

            </div>


            <button
              type="button"
              className="refresh-button"
              onClick={loadDevelopers}
            >

              <span>
                ↻
              </span>

              Refresh

            </button>

          </div>


          {/* ====================================================
              SEARCH
              ==================================================== */}

          <div className="search-wrapper">

            <span className="search-icon">
              ⌕
            </span>


            <input
              type="text"
              value={search}
              placeholder="Search by name, location, email or developer ID..."
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />


            {search && (

              <button
                type="button"
                className="clear-search"
                onClick={clearSearch}
                aria-label="Clear search"
              >
                ×
              </button>

            )}

          </div>


          {/* ====================================================
              RESULTS BAR
              ==================================================== */}

          <div className="results-bar">

            <span>

              Showing{" "}

              <strong>
                {filteredDevelopers.length}
              </strong>{" "}

              developer
              {filteredDevelopers.length !== 1
                ? "s"
                : ""}

            </span>


            {search && (

              <span className="search-result-text">

                Search results for
                {" "}

                "{search}"

              </span>

            )}

          </div>


          {/* ====================================================
              EMPTY SEARCH
              ==================================================== */}

          {filteredDevelopers.length === 0 && (

            <div className="empty-state">

              <div className="empty-icon">
                ⌕
              </div>


              <h3>
                No developers found
              </h3>


              <p>
                Try searching with a different
                name, location, email, or
                developer ID.
              </p>


              <button
                type="button"
                className="retry-button"
                onClick={clearSearch}
              >
                Clear Search
              </button>

            </div>

          )}


          {/* ====================================================
              DEVELOPER GRID
              ==================================================== */}

          {filteredDevelopers.length > 0 && (

            <div className="developer-grid">

              {filteredDevelopers.map(
                (developer) => (

                  <DeveloperCard
                    key={
                      developer.developerId
                    }

                    developer={
                      developer
                    }

                    onViewProfile={
                      openDeveloperProfile
                    }
                  />

                )
              )}

            </div>

          )}

        </main>


        {/* ======================================================
            FOOTER
            ====================================================== */}

        <footer className="dashboard-footer">

          <div className="dashboard-container">

            <span>
              SkillGraph
            </span>


            <span>
              Developer Intelligence
              Platform
            </span>


            <span className="footer-status">

              <span></span>

              API Connected

            </span>

          </div>

        </footer>


      </div>
    </>
  );
}


export default Dashboard;