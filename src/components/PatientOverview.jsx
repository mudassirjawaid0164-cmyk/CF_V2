import { useContext } from "react";

import {
  PatientContext,
} from "../context/PatientContext";

import {
  runClinicalIntelligence,
} from "../intelligence/intelligenceHub";

function PatientOverview() {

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
          padding: "20px",
          borderRadius: "16px",
        }}
      >

        Select a patient from the list.

      </div>

    );

  }

  const intelligence =
    runClinicalIntelligence(
      selectedPatient
    );

  const findings =
    intelligence.findings;

  return (

    <div>

      {/* Patient Banner */}

      <div
        style={{
          background:
            "linear-gradient(90deg,#0D9488,#0F766E)",
          color: "white",
          padding: "20px",
          borderRadius: "16px",
          marginBottom: "20px",
        }}
      >

        <div
          style={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems:
              "center",
            flexWrap: "wrap",
          }}
        >

          <div>

            <h2
              style={{
                margin: 0,
              }}
            >
              {selectedPatient.name}
            </h2>

            <div
              style={{
                display: "flex",
                gap: "25px",
                flexWrap: "wrap",
                marginTop: "10px",
              }}
            >

              <span>
                MRN:
                {" "}
                {selectedPatient.id}
              </span>

              <span>
                Age:
                {" "}
                {selectedPatient.age}
              </span>

              <span>
                Gender:
                {" "}
                {selectedPatient.gender}
              </span>

              <span>
                Diagnosis:
                {" "}
                {selectedPatient.diagnosis}
              </span>

            </div>

          </div>

          <div
            style={{
              textAlign:
                "center",
            }}
          >

            <div
              style={{
                fontSize:
                  "36px",
                fontWeight:
                  "700",
                color:
                  intelligence.riskColor,
              }}
            >

              {
                intelligence.riskScore
              }

            </div>

            <div
              style={{
                fontWeight:
                  "600",
              }}
            >

              {
                intelligence.riskLevel
              }

            </div>

          </div>

        </div>

      </div>

      {/* Clinical Grid */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "20px",
        }}
      >

        {/* Vitals */}

        <Card title="Vitals">

          <div>
            Heart Rate:
            {" "}
            {selectedPatient.vitals?.heartRate}
          </div>

          <div>
            Respiratory Rate:
            {" "}
            {selectedPatient.vitals?.respRate}
          </div>

          <div>
            SpO2:
            {" "}
            {selectedPatient.vitals?.spo2}
          </div>

          <div>
            Temperature:
            {" "}
            {selectedPatient.vitals?.temp}
          </div>

          <div>
            Systolic BP:
            {" "}
            {selectedPatient.vitals?.systolicBP}
          </div>

          <hr />

          <div>
            BMI:
            {" "}
            {intelligence.bmi || "N/A"}
          </div>

        </Card>

        {/* Laboratory */}

        <Card title="Laboratory">

          <div>
            WBC:
            {" "}
            {selectedPatient.labs?.wbc}
          </div>

          <div>
            Creatinine:
            {" "}
            {selectedPatient.labs?.creatinine}
          </div>

          <div>
            Albumin:
            {" "}
            {selectedPatient.labs?.albumin}
          </div>

        </Card>

        {/* Medications */}

        <Card title="Medications">

          {selectedPatient
            .medications?.length > 0 ? (

            selectedPatient
              .medications
              .map(
                (
                  medication,
                  index
                ) => (

                  <div
                    key={index}
                  >
                    {medication}
                  </div>

                )
              )

          ) : (

            <div>
              No Medications
            </div>

          )}

        </Card>

        {/* Intelligence */}

        <Card title="Clinical Intelligence">

          {findings.length > 0 ? (

            findings.map(
              (
                item,
                index
              ) => (

                <div
                  key={index}
                  style={{
                    marginBottom:
                      "10px",
                  }}
                >

                  ⚠ {item.message}

                </div>

              )
            )

          ) : (

            <div>
              No Findings
            </div>

          )}

        </Card>

      </div>

      {/* AI Summary */}

      <div
        style={{
          background:
            "#FFFFFF",
          padding: "20px",
          borderRadius:
            "16px",
          marginTop:
            "20px",
        }}
      >

        <h3>
          AI Clinical Summary
        </h3>

        <p>

          Patient
          {" "}
          {selectedPatient.name}
          {" "}
          currently has
          {" "}
          {findings.length}
          {" "}
          active intelligence findings.

        </p>

        <div
          style={{
            marginTop:
              "15px",
            display:
              "inline-block",
            padding:
              "10px 16px",
            borderRadius:
              "10px",
            background:
              intelligence.riskColor,
            color:
              "#FFFFFF",
            fontWeight:
              "700",
          }}
        >

          Risk Score:
          {" "}
          {
            intelligence.riskScore
          }

          {" | "}

          {
            intelligence.riskLevel
          }

        </div>

      </div>

    </div>

  );

}

function Card({
  title,
  children,
}) {

  return (

    <div
      style={{
        background:
          "#FFFFFF",
        padding: "20px",
        borderRadius:
          "16px",
      }}
    >

      <h3
        style={{
          marginTop: 0,
        }}
      >

        {title}

      </h3>

      {children}

    </div>

  );

}

export default PatientOverview;