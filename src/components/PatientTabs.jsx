import { useState } from "react";

import PatientOverview from "./PatientOverview";
import ClinicalTimeline from "./ClinicalTimeline";

function PatientTabs() {
  const [activeTab, setActiveTab] =
    useState("overview");

  const tabStyle = (
    tab
  ) => ({
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: 600,
    fontSize: "14px",

    background:
      activeTab === tab
        ? "#0D9488"
        : "#E2E8F0",

    color:
      activeTab === tab
        ? "#FFFFFF"
        : "#0F172A",
  });

  const cardStyle = {
    background: "#FFFFFF",
    padding: "20px",
    borderRadius: "16px",
  };

  return (
    <div>

      {/* Tabs */}

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <button
          style={tabStyle(
            "overview"
          )}
          onClick={() =>
            setActiveTab(
              "overview"
            )
          }
        >
          Overview
        </button>

        <button
          style={tabStyle(
            "timeline"
          )}
          onClick={() =>
            setActiveTab(
              "timeline"
            )
          }
        >
          Timeline
        </button>

        <button
          style={tabStyle(
            "labs"
          )}
          onClick={() =>
            setActiveTab(
              "labs"
            )
          }
        >
          Labs
        </button>

        <button
          style={tabStyle(
            "orders"
          )}
          onClick={() =>
            setActiveTab(
              "orders"
            )
          }
        >
          Orders
        </button>

        <button
          style={tabStyle(
            "intelligence"
          )}
          onClick={() =>
            setActiveTab(
              "intelligence"
            )
          }
        >
          Intelligence
        </button>

        <button
          style={tabStyle(
            "documents"
          )}
          onClick={() =>
            setActiveTab(
              "documents"
            )
          }
        >
          Documentation
        </button>
      </div>

      {/* Overview */}

      {activeTab ===
        "overview" && (
        <PatientOverview />
      )}

      {/* Timeline */}

      {activeTab ===
        "timeline" && (
        <ClinicalTimeline />
      )}

      {/* Labs */}

      {activeTab ===
        "labs" && (
        <div style={cardStyle}>
          <h2>
            Laboratory Results
          </h2>

          <p>
            Latest Labs will
            appear here.
          </p>
        </div>
      )}

      {/* Orders */}

      {activeTab ===
        "orders" && (
        <div style={cardStyle}>
          <h2>
            Orders &
            Treatments
          </h2>

          <p>
            Medication,
            imaging and
            treatment orders
            will appear here.
          </p>
        </div>
      )}

      {/* Intelligence */}

      {activeTab ===
        "intelligence" && (
        <div style={cardStyle}>
          <h2>
            Clinical
            Intelligence
          </h2>

          <p>
            AI Insights,
            Care Gaps,
            Readmission
            Risk, CDI
            Opportunities,
            Sepsis
            Surveillance.
          </p>
        </div>
      )}

      {/* Documentation */}

      {activeTab ===
        "documents" && (
        <div style={cardStyle}>
          <h2>
            Documentation
          </h2>

          <p>
            Progress Notes,
            H&P, Consults,
            Discharge Summary
            and AI Note
            Generation.
          </p>
        </div>
      )}

    </div>
  );
}

export default PatientTabs;