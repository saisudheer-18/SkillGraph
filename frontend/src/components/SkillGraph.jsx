import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Background,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import "./SkillGraph.css";


// ============================================================
// HELPERS
// ============================================================

const text = (value, fallback = "") => {
  if (
    value === null ||
    value === undefined
  ) {
    return fallback;
  }

  const result = String(value).trim();

  return result || fallback;
};


const normalize = (value) =>
  text(value)
    .toLowerCase()
    .replace(/[^a-z0-9+#.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();


const initials = (name = "") => {
  const parts = text(
    name,
    "Developer"
  )
    .split(/\s+/)
    .filter(Boolean);

  return (
    parts
      .slice(0, 2)
      .map(
        (part) =>
          part.charAt(0)
      )
      .join("")
      .toUpperCase() || "DV"
  );
};


// ============================================================
// SKILLS
// ============================================================

const skillName = (item) => {
  if (
    typeof item === "string"
  ) {
    return item;
  }

  return text(
    item?.skill ??
      item?.skillName ??
      item?.name,
    "Skill"
  );
};


const skillCategory = (item) => {
  if (
    typeof item === "string"
  ) {
    return "Technical Skill";
  }

  return text(
    item?.category,
    "Technical Skill"
  );
};


const skillId = (
  item,
  index
) => {
  if (
    typeof item === "string"
  ) {
    return `string-${index}`;
  }

  return text(
    item?.skillId ??
      item?.id,
    `skill-${index}`
  );
};


// ============================================================
// PROJECTS
// ============================================================

const projectName = (item) => {
  if (
    typeof item === "string"
  ) {
    return item;
  }

  return text(
    item?.project ??
      item?.projectName ??
      item?.name ??
      item?.title,
    "Unnamed Project"
  );
};


const projectDescription = (
  item
) => {
  if (
    typeof item === "string"
  ) {
    return "";
  }

  return text(
    item?.description,
    "Connected project"
  );
};


const projectId = (
  item,
  index
) => {
  if (
    typeof item === "string"
  ) {
    return `string-${index}`;
  }

  return text(
    item?.projectId ??
      item?.id,
    `project-${index}`
  );
};


// ============================================================
// TECHNOLOGIES
// ============================================================

const technologyName = (
  item
) => {
  if (
    typeof item === "string"
  ) {
    return item;
  }

  return text(
    item?.technology ??
      item?.technologyName ??
      item?.name,
    "Technology"
  );
};


const technologyId = (
  item,
  index
) => {
  if (
    typeof item === "string"
  ) {
    return `string-${index}`;
  }

  return text(
    item?.technologyId ??
      item?.id,
    `technology-${index}`
  );
};


const technologyProjectId = (
  item
) => {
  if (
    !item ||
    typeof item !== "object"
  ) {
    return "";
  }

  return text(
    item?.projectId
  );
};


// ============================================================
// JOBS
// ============================================================

const jobTitle = (item) => {
  if (
    typeof item === "string"
  ) {
    return item;
  }

  return text(
    item?.job ??
      item?.jobTitle ??
      item?.title ??
      item?.position,
    "Job Opportunity"
  );
};


const jobId = (
  item,
  index
) => {
  if (
    typeof item === "string"
  ) {
    return `string-${index}`;
  }

  return text(
    item?.jobId ??
      item?.id,
    `job-${index}`
  );
};


const jobCompany = (item) => {
  if (
    typeof item === "string"
  ) {
    return "";
  }

  return text(
    item?.company ??
      item?.companyName ??
      item?.employer
  );
};


const jobLocation = (item) => {
  if (
    typeof item === "string"
  ) {
    return "";
  }

  return text(
    item?.location ??
      item?.jobLocation
  );
};


const matchingSkills = (
  item
) => {
  if (
    !item ||
    typeof item !== "object"
  ) {
    return [];
  }

  const value =
    item?.matchingSkills ??
    item?.matching_skills ??
    item?.skills ??
    [];

  if (
    Array.isArray(value)
  ) {
    return value
      .map((skill) => {
        if (
          typeof skill === "string"
        ) {
          return skill;
        }

        return text(
          skill?.skill ??
            skill?.name
        );
      })
      .filter(Boolean);
  }

  if (
    typeof value === "string"
  ) {
    return value
      .split(",")
      .map(
        (item) => item.trim()
      )
      .filter(Boolean);
  }

  return [];
};


// ============================================================
// NODE: DEVELOPER
// ============================================================

function DeveloperNode({
  data,
}) {
  return (
    <div className="sg-node sg-developer">

      <Handle
        id="developer-left"
        type="target"
        position={Position.Left}
        className="sg-handle"
      />

      <Handle
        id="developer-right"
        type="source"
        position={Position.Right}
        className="sg-handle"
      />

      <div className="sg-avatar">
        {initials(data.name)}
      </div>

      <div className="sg-node-content">

        <span className="sg-eyebrow">
          DEVELOPER
        </span>

        <h3 title={data.name}>
          {data.name}
        </h3>

        <p>
          {data.location}
        </p>

        <div className="sg-developer-meta">

          <span>
            {data.experience}{" "}
            {data.experience === 1
              ? "Year"
              : "Years"}
          </span>

          <span className="sg-connected">
            ● Connected
          </span>

        </div>

      </div>

    </div>
  );
}


// ============================================================
// NODE: SKILL
// ============================================================

function SkillNode({
  data,
}) {
  return (
    <div className="sg-node sg-skill">

      <Handle
        id="skill-right"
        type="source"
        position={Position.Right}
        className="sg-handle"
      />

      <div className="sg-icon">
        ✦
      </div>

      <div className="sg-node-content">

        <span className="sg-eyebrow">
          SKILL
        </span>

        <h3 title={data.name}>
          {data.name}
        </h3>

        <p>
          {data.category}
        </p>

      </div>

    </div>
  );
}


// ============================================================
// NODE: PROJECT
// ============================================================

function ProjectNode({
  data,
}) {
  return (
    <div className="sg-node sg-project">

      <Handle
        id="project-left"
        type="target"
        position={Position.Left}
        className="sg-handle"
      />

      <Handle
        id="project-right"
        type="source"
        position={Position.Right}
        className="sg-handle"
      />

      <div className="sg-icon">
        ◈
      </div>

      <div className="sg-node-content">

        <span className="sg-eyebrow">
          PROJECT
        </span>

        <h3 title={data.name}>
          {data.name}
        </h3>

        <p title={data.description}>
          {data.description}
        </p>

      </div>

    </div>
  );
}


// ============================================================
// NODE: TECHNOLOGY
// ============================================================

function TechnologyNode({
  data,
}) {
  return (
    <div className="sg-node sg-technology">

      <Handle
        id="technology-left"
        type="target"
        position={Position.Left}
        className="sg-handle"
      />

      <div className="sg-icon">
        ⚙
      </div>

      <div className="sg-node-content">

        <span className="sg-eyebrow">
          TECHNOLOGY
        </span>

        <h3 title={data.name}>
          {data.name}
        </h3>

        <p>
          {data.type}
        </p>

      </div>

    </div>
  );
}


// ============================================================
// NODE: JOB
// ============================================================

function JobNode({
  data,
}) {
  return (
    <div className="sg-node sg-job">

      <Handle
        id="job-left"
        type="target"
        position={Position.Left}
        className="sg-handle"
      />

      <div className="sg-icon">
        💼
      </div>

      <div className="sg-node-content">

        <span className="sg-eyebrow">
          RECOMMENDED JOB
        </span>

        <h3 title={data.title}>
          {data.title}
        </h3>

        {data.company && (
          <p>
            {data.company}
          </p>
        )}

        {data.location && (
          <span className="sg-location">
            📍 {data.location}
          </span>
        )}

        {data.matchingSkills?.length >
          0 && (
          <span className="sg-match">
            {data.matchingSkills.length}{" "}
            matching{" "}
            {data.matchingSkills.length === 1
              ? "skill"
              : "skills"}
          </span>
        )}

      </div>

    </div>
  );
}


const nodeTypes = {
  developer: DeveloperNode,
  skill: SkillNode,
  project: ProjectNode,
  technology: TechnologyNode,
  job: JobNode,
};


// ============================================================
// MAIN GRAPH
// ============================================================

function SkillGraphContent({
  developer,
  skills = [],
  projects = [],
  technologies = [],
  recommendations = [],
}) {

  const {
    fitView,
    zoomIn,
    zoomOut,
  } = useReactFlow();


  const [
    filter,
    setFilter,
  ] = useState("all");

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    zoom,
    setZoom,
  ] = useState(100);


  const safeSkills =
    Array.isArray(skills)
      ? skills
      : [];

  const safeProjects =
    Array.isArray(projects)
      ? projects
      : [];

  const safeTechnologies =
    Array.isArray(technologies)
      ? technologies
      : [];

  const safeJobs =
    Array.isArray(recommendations)
      ? recommendations
      : [];


  // ==========================================================
  // UNIQUE TECHNOLOGIES
  // ==========================================================

  const uniqueTechnologies =
    useMemo(() => {

      const map =
        new Map();

      safeTechnologies.forEach(
        (technology) => {

          const name =
            technologyName(
              technology
            );

          const key =
            normalize(name);

          if (!map.has(key)) {
            map.set(
              key,
              technology
            );
          }

        }
      );

      return Array.from(
        map.values()
      );

    }, [
      safeTechnologies,
    ]);


  // ==========================================================
  // SEARCH
  // ==========================================================

  const searchValue =
    normalize(search);


  const matches =
    useCallback(
      (value) => {

        if (!searchValue) {
          return true;
        }

        return normalize(
          value
        ).includes(
          searchValue
        );

      },
      [
        searchValue,
      ]
    );


  // ==========================================================
  // NODE VISIBILITY
  // ==========================================================

  const visible =
    useCallback(
      (
        type,
        name
      ) => {

        const filterMatches =
          filter === "all" ||
          filter === type;

        return (
          filterMatches &&
          matches(name)
        );

      },
      [
        filter,
        matches,
      ]
    );


  // ==========================================================
  // GRAPH DATA
  // ==========================================================

  const {
    nodes,
    edges,
  } = useMemo(() => {

    const graphNodes = [];
    const graphEdges = [];


    if (!developer) {
      return {
        nodes: [],
        edges: [],
      };
    }


    // ========================================================
    // DYNAMIC POSITIONS
    // ========================================================

    const skillGap = 108;
    const projectGap = 145;
    const technologyGap = 105;
    const jobGap = 116;


    const visibleSkillItems =
      safeSkills.filter(
        (item) =>
          visible(
            "skill",
            skillName(item)
          )
      );


    const visibleProjectItems =
      safeProjects.filter(
        (item) =>
          visible(
            "project",
            projectName(item)
          )
      );


    const visibleTechnologyItems =
      uniqueTechnologies.filter(
        (item) =>
          visible(
            "technology",
            technologyName(item)
          )
      );


    const visibleJobItems =
      safeJobs.filter(
        (item) =>
          visible(
            "job",
            jobTitle(item)
          )
      );


    const maxRows = Math.max(
      visibleSkillItems.length,
      visibleProjectItems.length,
      visibleTechnologyItems.length,
      visibleJobItems.length,
      1
    );


    const graphHeight =
      Math.max(
        560,
        maxRows * 120
      );


    const developerY =
      Math.max(
        220,
        graphHeight / 2 - 55
      );


    // ========================================================
    // DEVELOPER
    // ========================================================

    const developerNodeId =
      "developer-center";


    graphNodes.push({

      id:
        developerNodeId,

      type:
        "developer",

      position: {
        x: 520,
        y: developerY,
      },

      data: {

        name:
          text(
            developer.name,
            "Developer"
          ),

        location:
          text(
            developer.location,
            "Location unavailable"
          ),

        experience:
          Number(
            developer.experienceYears ??
            developer.experience ??
            0
          ),

      },

      draggable: false,

    });


    // ========================================================
    // SKILLS
    // ========================================================

    visibleSkillItems.forEach(
      (
        item,
        index
      ) => {

        const id =
          `skill-${skillId(
            item,
            index
          )}`;


        const totalHeight =
          (visibleSkillItems.length - 1) *
          skillGap;


        const y =
          Math.max(
            45,
            developerY +
              55 -
              totalHeight / 2 +
              index * skillGap
          );


        graphNodes.push({

          id,

          type:
            "skill",

          position: {
            x: 40,
            y,
          },

          data: {

            name:
              skillName(item),

            category:
              skillCategory(item),

          },

        });


        graphEdges.push({

          id:
            `developer-skill-${id}`,

          source:
            id,

          sourceHandle:
            "skill-right",

          target:
            developerNodeId,

          targetHandle:
            "developer-left",

          type:
            "smoothstep",

          label:
            visibleSkillItems.length <= 6
              ? "HAS SKILL"
              : "",

          markerEnd: {
            type:
              MarkerType.ArrowClosed,
          },

          className:
            "sg-edge sg-skill-edge",

        });

      }
    );


    // ========================================================
    // PROJECTS
    // ========================================================

    visibleProjectItems.forEach(
      (
        item,
        index
      ) => {

        const pId =
          projectId(
            item,
            index
          );

        const id =
          `project-${pId}`;


        const totalHeight =
          (visibleProjectItems.length - 1) *
          projectGap;


        const y =
          Math.max(
            50,
            developerY +
              55 -
              totalHeight / 2 +
              index * projectGap
          );


        graphNodes.push({

          id,

          type:
            "project",

          position: {
            x: 870,
            y,
          },

          data: {

            name:
              projectName(item),

            description:
              projectDescription(
                item
              ),

          },

        });


        graphEdges.push({

          id:
            `developer-project-${id}`,

          source:
            developerNodeId,

          sourceHandle:
            "developer-right",

          target:
            id,

          targetHandle:
            "project-left",

          type:
            "smoothstep",

          label:
            visibleProjectItems.length <= 4
              ? "BUILT"
              : "",

          markerEnd: {
            type:
              MarkerType.ArrowClosed,
          },

          className:
            "sg-edge sg-project-edge",

        });

      }
    );


    // ========================================================
    // TECHNOLOGIES
    // ========================================================

    visibleTechnologyItems.forEach(
      (
        item,
        index
      ) => {

        const id =
          `technology-${technologyId(
            item,
            index
          )}`;


        const y =
          70 +
          index * technologyGap;


        graphNodes.push({

          id,

          type:
            "technology",

          position: {
            x: 870,
            y:
              graphHeight +
              40 -
              visibleTechnologyItems.length *
                technologyGap +
              index *
                technologyGap,
          },

          data: {

            name:
              technologyName(
                item
              ),

            type:
              text(
                item?.type,
                "Technology"
              ),

          },

        });

      }
    );


    // ========================================================
    // PROJECT → TECHNOLOGY
    // ========================================================

    visibleTechnologyItems.forEach(
      (
        technology,
        index
      ) => {

        const pId =
          technologyProjectId(
            technology
          );


        if (!pId) {
          return;
        }


        const projectNodeId =
          `project-${pId}`;


        const technologyNodeId =
          `technology-${technologyId(
            technology,
            index
          )}`;


        const projectExists =
          graphNodes.some(
            (node) =>
              node.id ===
              projectNodeId
          );


        if (!projectExists) {
          return;
        }


        graphEdges.push({

          id:
            `project-technology-${technologyNodeId}`,

          source:
            projectNodeId,

          sourceHandle:
            "project-right",

          target:
            technologyNodeId,

          targetHandle:
            "technology-left",

          type:
            "smoothstep",

          label:
            "USES",

          markerEnd: {
            type:
              MarkerType.ArrowClosed,
          },

          className:
            "sg-edge sg-technology-edge",

        });

      }
    );


    // ========================================================
    // JOBS
    // ========================================================

    visibleJobItems.forEach(
      (
        job,
        index
      ) => {

        const id =
          `job-${jobId(
            job,
            index
          )}`;


        const totalHeight =
          (visibleJobItems.length - 1) *
          jobGap;


        const y =
          Math.max(
            45,
            developerY +
              55 -
              totalHeight / 2 +
              index * jobGap
          );


        graphNodes.push({

          id,

          type:
            "job",

          position: {
            x: 1270,
            y,
          },

          data: {

            title:
              jobTitle(job),

            company:
              jobCompany(job),

            location:
              jobLocation(job),

            matchingSkills:
              matchingSkills(job),

          },

        });

      }
    );


    // ========================================================
    // SKILL → JOB MATCHING
    // ========================================================

    visibleJobItems.forEach(
      (
        job,
        jobIndex
      ) => {

        const jobNodeId =
          `job-${jobId(
            job,
            jobIndex
          )}`;


        const matchesForJob =
          matchingSkills(
            job
          );


        matchesForJob.forEach(
          (
            matchingSkill,
            matchIndex
          ) => {

            const matchingName =
              normalize(
                matchingSkill
              );


            const skillIndex =
              visibleSkillItems.findIndex(
                (skill) =>
                  normalize(
                    skillName(
                      skill
                    )
                  ) ===
                  matchingName
              );


            if (
              skillIndex === -1
            ) {
              return;
            }


            const skillNodeId =
              `skill-${skillId(
                visibleSkillItems[
                  skillIndex
                ],
                skillIndex
              )}`;


            graphEdges.push({

              id:
                `skill-job-${skillNodeId}-${jobNodeId}-${matchIndex}`,

              source:
                skillNodeId,

              sourceHandle:
                "skill-right",

              target:
                jobNodeId,

              targetHandle:
                "job-left",

              type:
                "smoothstep",

              label:
                matchIndex === 0
                  ? "MATCH"
                  : "",

              markerEnd: {
                type:
                  MarkerType.ArrowClosed,
              },

              className:
                "sg-edge sg-match-edge",

            });

          }
        );

      }
    );


    return {
      nodes: graphNodes,
      edges: graphEdges,
    };

  }, [
    developer,
    safeSkills,
    safeProjects,
    uniqueTechnologies,
    safeJobs,
    visible,
  ]);


  // ==========================================================
  // FIT
  // ==========================================================

  const fitGraph =
    useCallback(() => {

      fitView({

        padding:
          0.16,

        duration:
          500,

        minZoom:
          0.35,

        maxZoom:
          1.15,

      });

    }, [
      fitView,
    ]);


  // ==========================================================
  // RESET
  // ==========================================================

  const resetGraph =
    useCallback(() => {

      setFilter("all");

      setSearch("");

      window.setTimeout(
        fitGraph,
        100
      );

    }, [
      fitGraph,
    ]);


  // ==========================================================
  // AUTO FIT
  // ==========================================================

  useEffect(() => {

    const timer =
      window.setTimeout(
        fitGraph,
        150
      );

    return () =>
      window.clearTimeout(
        timer
      );

  }, [
    nodes.length,
    edges.length,
    fitGraph,
  ]);


  // ==========================================================
  // NO DEVELOPER
  // ==========================================================

  if (!developer) {

    return (
      <div className="sg-error">

        <div className="sg-error-icon">
          !
        </div>

        <h3>
          Developer data unavailable
        </h3>

        <p>
          The knowledge graph cannot
          be displayed.
        </p>

      </div>
    );

  }


  // ==========================================================
  // RENDER
  // ==========================================================

  return (
    <section className="skillgraph-section">

      {/* ======================================================
          HEADER
          ====================================================== */}

      <div className="sg-header">

        <div>

          <span className="sg-main-eyebrow">
            KNOWLEDGE GRAPH
          </span>

          <h2>
            Developer SkillGraph
          </h2>

          <p>
            Explore the skills,
            projects, technologies
            and recommended jobs
            connected to this developer.
          </p>

        </div>


        <div className="sg-summary">

          <div>
            <strong>
              {safeSkills.length}
            </strong>

            <span>
              Skills
            </span>
          </div>

          <div>
            <strong>
              {safeProjects.length}
            </strong>

            <span>
              Projects
            </span>
          </div>

          <div>
            <strong>
              {uniqueTechnologies.length}
            </strong>

            <span>
              Technologies
            </span>
          </div>

          <div>
            <strong>
              {safeJobs.length}
            </strong>

            <span>
              Jobs
            </span>
          </div>

        </div>

      </div>


      {/* ======================================================
          TOOLBAR
          ====================================================== */}

      <div className="sg-toolbar">

        <div className="sg-search">

          <span>
            ⌕
          </span>

          <input
            type="text"
            value={search}
            placeholder="Search graph..."
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
          />

          {search && (
            <button
              type="button"
              onClick={() =>
                setSearch("")
              }
            >
              ×
            </button>
          )}

        </div>


        <div className="sg-filters">

          {[
            ["all", "All", "◉"],
            ["skill", "Skills", "✦"],
            ["project", "Projects", "◈"],
            [
              "technology",
              "Technologies",
              "⚙",
            ],
            ["job", "Jobs", "💼"],
          ].map(
            (item) => {

              const [
                id,
                label,
                icon,
              ] = item;


              return (
                <button
                  key={id}
                  type="button"
                  className={
                    filter === id
                      ? "active"
                      : ""
                  }
                  onClick={() =>
                    setFilter(id)
                  }
                >

                  <span>
                    {icon}
                  </span>

                  {label}

                </button>
              );

            }
          )}

        </div>


        <div className="sg-actions">

          <button
            type="button"
            onClick={() =>
              zoomOut({
                duration: 250,
              })
            }
          >
            −
          </button>

          <span>
            {zoom}%
          </span>

          <button
            type="button"
            onClick={() =>
              zoomIn({
                duration: 250,
              })
            }
          >
            +
          </button>

          <button
            type="button"
            onClick={resetGraph}
          >
            Reset
          </button>

          <button
            type="button"
            className="sg-fit-button"
            onClick={fitGraph}
          >
            Fit Graph
          </button>

        </div>

      </div>


      {/* ======================================================
          GRAPH
          ====================================================== */}

      <div className="sg-graph">

        <div className="sg-column-title sg-skills-title">
          SKILLS
        </div>

        <div className="sg-column-title sg-core-title">
          DEVELOPER
        </div>

        <div className="sg-column-title sg-project-title">
          PROJECTS
        </div>

        <div className="sg-column-title sg-job-title">
          RECOMMENDED JOBS
        </div>


        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{
            padding: 0.16,
          }}
          minZoom={0.35}
          maxZoom={1.35}
          defaultEdgeOptions={{
            type: "smoothstep",
          }}
          onMove={(
            _event,
            viewport
          ) => {

            setZoom(
              Math.round(
                viewport.zoom *
                  100
              )
            );

          }}
          proOptions={{
            hideAttribution:
              true,
          }}
        >

          <Background
            gap={24}
            size={1}
          />

          <Controls
            showInteractive={
              false
            }
            position="bottom-left"
          />

          <MiniMap
            position="bottom-right"
            pannable
            zoomable
            nodeColor={(
              node
            ) => {

              switch (
                node.type
              ) {

                case "developer":
                  return "#635bff";

                case "skill":
                  return "#2563eb";

                case "project":
                  return "#7c3aed";

                case "technology":
                  return "#f59e0b";

                case "job":
                  return "#10b981";

                default:
                  return "#98a2b3";

              }

            }}
          />

        </ReactFlow>


        {/* EMPTY SEARCH */}

        {nodes.length <=
          1 &&
          search && (

          <div className="sg-empty">

            <div>
              ⌕
            </div>

            <h3>
              No matching nodes
            </h3>

            <p>
              Try another search term.
            </p>

            <button
              type="button"
              onClick={() =>
                setSearch("")
              }
            >
              Clear Search
            </button>

          </div>

        )}

      </div>


      {/* ======================================================
          LEGEND
          ====================================================== */}

      <div className="sg-legend">

        <span className="sg-legend-title">
          GRAPH LEGEND
        </span>

        <span>
          <i className="dot developer"></i>
          Developer
        </span>

        <span>
          <i className="dot skill"></i>
          Skill
        </span>

        <span>
          <i className="dot project"></i>
          Project
        </span>

        <span>
          <i className="dot technology"></i>
          Technology
        </span>

        <span>
          <i className="dot job"></i>
          Job
        </span>

      </div>


      {/* ======================================================
          HELP
          ====================================================== */}

      <div className="sg-help">

        <div>

          <strong>
            Explore
          </strong>

          <span>
            Drag the graph to explore
            connected entities.
          </span>

        </div>

        <div>

          <strong>
            Filter
          </strong>

          <span>
            Show only one graph category
            to reduce clutter.
          </span>

        </div>

        <div>

          <strong>
            Search
          </strong>

          <span>
            Find a specific skill,
            project or job.
          </span>

        </div>

        <div>

          <strong>
            Fit Graph
          </strong>

          <span>
            Automatically center all
            visible nodes.
          </span>

        </div>

      </div>

    </section>
  );
}


// ============================================================
// EXPORT
// ============================================================

export default function SkillGraph(
  props
) {

  return (
    <ReactFlowProvider>

      <SkillGraphContent
        {...props}
      />

    </ReactFlowProvider>
  );
}