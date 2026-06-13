import { useContext } from "react";

import {
  PatientContext,
} from "../context/PatientContext";

import {
  runClinicalIntelligence,
} from "../intelligence/intelligenceHub";

function ClinicalTimeline() {

  const {
    selectedPatient,
  } = useContext(
    PatientContext
  );

  if (!selectedPatient) {

    return (

      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "16px",
          padding: "20px",
        }}
      >

        Select a patient to view timeline.

      </div>

    );

  }

  const intelligence =
    runClinicalIntelligence(
      selectedPatient
    );

  return (

    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
      }}
    >

      <h2>
        Clinical Timeline
      </h2>

      {/* Admission */}

      <Section
        title="Admission Summary"
      >

        <p>
          Diagnosis:
          {" "}
          {selectedPatient.diagnosis}
        </p>

        <p>
          Patient:
          {" "}
          {selectedPatient.name}
        </p>

        <p>
          MRN:
          {" "}
          {selectedPatient.id}
        </p>

        <p>
          Code Status:
          Full Code
        </p>

      </Section>

      {/* Current Status */}

      <Section
        title="Current Clinical Status"
      >

        <p>
          Risk Score:
          {" "}
          {
            intelligence.riskScore
          }
        </p>

        <p>
          Risk Level:
          {" "}
          <span
            style={{
              color:
                intelligence.riskColor,
              fontWeight: 700,
            }}
          >

            {
              intelligence.riskLevel
            }

          </span>
        </p>

        <p>
          BMI:
          {" "}
          {
            intelligence.bmi ||
            "N/A"
          }
        </p>

      </Section>

      {/* Vitals */}

      <Section
        title="Vital Signs"
      >

        <p>
          HR:
          {" "}
          {
            selectedPatient
              .vitals
              ?.heartRate
          }
        </p>

        <p>
          RR:
          {" "}
          {
            selectedPatient
              .vitals
              ?.respRate
          }
        </p>

        <p>
          SpO2:
          {" "}
          {
            selectedPatient
              .vitals
              ?.spo2
          }
        </p>

        <p>
          Temp:
          {" "}
          {
            selectedPatient
              .vitals
              ?.temp
          }
        </p>

        <p>
          SBP:
          {" "}
          {
            selectedPatient
              .vitals
              ?.systolicBP
          }
        </p>

      </Section>

      {/* Labs */}

      <Section
        title="Laboratory Intelligence"
      >

        <p>
          WBC:
          {" "}
          {
            selectedPatient
              .labs
              ?.wbc
          }
        </p>

        <p>
          Creatinine:
          {" "}
          {
            selectedPatient
              .labs
              ?.creatinine
          }
        </p>

        <p>
          Albumin:
          {" "}
          {
            selectedPatient
              .labs
              ?.albumin
          }
        </p>

      </Section>

      {/* Medications */}

      <Section
        title="Medication Review"
      >

        {

          selectedPatient
            .medications
            ?.length > 0 ?

            selectedPatient
              .medications
              .map(
                (
                  medication,
                  index
                ) => (

                  <p
                    key={
                      index
                    }
                  >

                    {medication}

                  </p>

                )
              )

            :

            <p>
              No
              medications
            </p>

        }

      </Section>

      {/* Intelligence */}

      <Section
        title="Clinical Intelligence"
      >

        {

          intelligence
            .findings
            .length > 0 ?

            intelligence
              .findings
              .map(
                (
                  item,
                  index
                ) => (

                  <p
                    key={
                      index
                    }
                  >

                    ⚠
                    {" "}
                    {
                      item.message
                    }

                  </p>

                )
              )

            :

            <p>
              No
              findings
            </p>

        }

      </Section>

      {/* Discharge */}

      <Section
        title="Discharge Planning"
      >

        <p>
          Expected LOS:
          5 Days
        </p>

        <p>
          Predicted
          Disposition:
          Home Health
        </p>

        <p>
          PT Evaluation
          Recommended
        </p>

      </Section>

      {/* AI Summary */}

      <Section
        title="AI Clinical Summary"
      >

        <p>

          Patient
          {" "}
          {
            selectedPatient.name
          }
          {" "}
          currently has
          {" "}
          {
            intelligence
              .findings
              .length
          }
          {" "}
          active
          clinical
          findings.

        </p>

      </Section>

    </div>

  );

}

function Section({
  title,
  children,
}) {

  return (

    <details
      style={{
        marginBottom:
          "12px",
        border:
          "1px solid #E2E8F0",
        borderRadius:
          "10px",
        padding:
          "12px",
      }}
    >

      <summary
        style={{
          cursor:
            "pointer",
          fontWeight:
            "700",
        }}
      >

        {title}

      </summary>

      <div
        style={{
          marginTop:
            "12px",
        }}
      >

        {children}

      </div>

    </details>

  );

}

export default ClinicalTimeline;