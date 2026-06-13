import {
  useContext,
} from "react";

import {
  PatientContext,
} from "../context/PatientContext";

function ClinicalProfile() {

  const {
    selectedPatient,
  } = useContext(
    PatientContext
  );

  if (!selectedPatient) {
    return (
      <div
        style={{
          background:
            "#FFFFFF",
          borderRadius:
            "16px",
          padding: "20px",
          marginBottom:
            "20px",
        }}
      >
        <h2>
          Clinical Profile
        </h2>

        <p>
          Please select a
          patient from the
          patient list.
        </p>
      </div>
    );
  }

  return (
    <div
      style={{
        background:
          "#FFFFFF",
        borderRadius:
          "16px",
        padding: "20px",
        marginBottom:
          "20px",
      }}
    >
      <h2>
        Clinical Profile
      </h2>

      <div
        style={{
          display:
            "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "15px",
        }}
      >
        <div>
          <strong>
            Patient Name:
          </strong>{" "}
          {
            selectedPatient.name
          }
        </div>

        <div>
          <strong>
            MRN:
          </strong>{" "}
          {
            selectedPatient.id
          }
        </div>

        <div>
          <strong>
            Age:
          </strong>{" "}
          {
            selectedPatient.age
          }
        </div>

        <div>
          <strong>
            Gender:
          </strong>{" "}
          {
            selectedPatient.gender
          }
        </div>

        <div>
          <strong>
            Diagnosis:
          </strong>{" "}
          {
            selectedPatient.diagnosis
          }
        </div>

        <div>
          <strong>
            Insurance:
          </strong>{" "}
          Medicare
        </div>

        <div>
          <strong>
            Attending:
          </strong>{" "}
          Dr. Rahim
        </div>

        <div>
          <strong>
            Code Status:
          </strong>{" "}
          Full Code
        </div>

        <div>
          <strong>
            Expected LOS:
          </strong>{" "}
          5 Days
        </div>

        <div>
          <strong>
            Disposition:
          </strong>{" "}
          Home Health
        </div>
      </div>
    </div>
  );
}

export default ClinicalProfile;