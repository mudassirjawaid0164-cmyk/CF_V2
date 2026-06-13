import {
  useState,
  useContext,
  useEffect,
} from "react";

import {
  PatientContext,
} from "../context/PatientContext";

import {
  runClinicalIntelligence,
} from "../intelligence/intelligenceHub";

function IntelligenceCenterCard() {

  const [activePanel, setActivePanel] =
    useState(null);

  const {
    selectedPatient,
    intelligenceResults,
    setIntelligenceResults,
  } = useContext(
    PatientContext
  );

  useEffect(() => {

    if (!selectedPatient)
      return;

    const findings =
      runClinicalIntelligence(
        selectedPatient
      );

    setIntelligenceResults(
      findings
    );

  }, [selectedPatient]);

  const riskFindings =
    intelligenceResults.filter(
      (item) =>
        item.type ===
          "Clinical Risk" ||
        item.type ===
          "Readmission" ||
        item.type ===
          "Sepsis"
    );

  const cdiFindings =
    intelligenceResults.filter(
      (item) =>
        item.type ===
        "CDI"
    );

  const careGapFindings =
    intelligenceResults.filter(
      (item) =>
        item.type ===
        "Care Gap"
    );

  const medicationFindings =
    intelligenceResults.filter(
      (item) =>
        item.type ===
        "Medication"
    );

  const tileStyle = {
    background: "#FFFFFF",
    padding: "20px",
    borderRadius: "16px",
    cursor: "pointer",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.08)",
  };

  return (
    <div
      style={{
        background:
          "#FFFFFF",
        padding: "20px",
        borderRadius:
          "16px",
        marginBottom:
          "20px",
      }}
    >

      <h2>
        Clinical Intelligence Center
      </h2>

      {!selectedPatient && (
        <div>
          Select a patient
          to run
          intelligence.
        </div>
      )}

      {selectedPatient && (
        <>
          <div
            style={{
              display:
                "grid",
              gridTemplateColumns:
                "repeat(4,1fr)",
              gap: "20px",
            }}
          >

            <div
              style={
                tileStyle
              }
              onClick={() =>
                setActivePanel(
                  "risk"
                )
              }
            >
              <h3>
                Clinical Risk
              </h3>

              <div
                style={{
                  fontSize:
                    "30px",
                  color:
                    "#DC2626",
                  fontWeight:
                    700,
                }}
              >
                {
                  riskFindings.length
                }
              </div>
            </div>

            <div
              style={
                tileStyle
              }
              onClick={() =>
                setActivePanel(
                  "cdi"
                )
              }
            >
              <h3>
                CDI
              </h3>

              <div
                style={{
                  fontSize:
                    "30px",
                  color:
                    "#2563EB",
                  fontWeight:
                    700,
                }}
              >
                {
                  cdiFindings.length
                }
              </div>
            </div>

            <div
              style={
                tileStyle
              }
              onClick={() =>
                setActivePanel(
                  "caregaps"
                )
              }
            >
              <h3>
                Care Gaps
              </h3>

              <div
                style={{
                  fontSize:
                    "30px",
                  color:
                    "#D97706",
                  fontWeight:
                    700,
                }}
              >
                {
                  careGapFindings.length
                }
              </div>
            </div>

            <div
              style={
                tileStyle
              }
              onClick={() =>
                setActivePanel(
                  "medication"
                )
              }
            >
              <h3>
                Medication
              </h3>

              <div
                style={{
                  fontSize:
                    "30px",
                  color:
                    "#059669",
                  fontWeight:
                    700,
                }}
              >
                {
                  medicationFindings.length
                }
              </div>
            </div>

          </div>

          {activePanel && (
            <div
              style={{
                marginTop:
                  "20px",
                background:
                  "#F8FAFC",
                padding:
                  "20px",
                borderRadius:
                  "12px",
              }}
            >

              <h3>
                Findings
              </h3>

              <ul>

                {activePanel ===
                  "risk" &&
                  riskFindings.map(
                    (
                      item,
                      index
                    ) => (
                      <li
                        key={
                          index
                        }
                      >
                        {
                          item.message
                        }
                      </li>
                    )
                  )}

                {activePanel ===
                  "cdi" &&
                  cdiFindings.map(
                    (
                      item,
                      index
                    ) => (
                      <li
                        key={
                          index
                        }
                      >
                        {
                          item.message
                        }
                      </li>
                    )
                  )}

                {activePanel ===
                  "caregaps" &&
                  careGapFindings.map(
                    (
                      item,
                      index
                    ) => (
                      <li
                        key={
                          index
                        }
                      >
                        {
                          item.message
                        }
                      </li>
                    )
                  )}

                {activePanel ===
                  "medication" &&
                  medicationFindings.map(
                    (
                      item,
                      index
                    ) => (
                      <li
                        key={
                          index
                        }
                      >
                        {
                          item.message
                        }
                      </li>
                    )
                  )}

              </ul>

            </div>
          )}
        </>
      )}

    </div>
  );
}

export default IntelligenceCenterCard;