import {
  useContext,
} from "react";

import {
  PatientContext,
} from "../context/PatientContext";

function PatientList({
  patients,
  onDelete,
}) {

  const {
    selectedPatient,
    setSelectedPatient,
  } = useContext(
    PatientContext
  );

  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "20px",
      }}
    >
      <h3>
        Patient List
      </h3>

      {patients.length === 0 && (
        <div>
          No Patients Found
        </div>
      )}

      {patients.map(
        (patient) => (
          <div
            key={patient.id}
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              padding: "12px",
              marginBottom:
                "8px",
              borderRadius:
                "10px",

              background:
                selectedPatient?.id ===
                patient.id
                  ? "#DBEAFE"
                  : "#F8FAFC",

              border:
                selectedPatient?.id ===
                patient.id
                  ? "1px solid #3B82F6"
                  : "1px solid #E2E8F0",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight:
                    600,
                }}
              >
                {
                  patient.name
                }
              </div>

              <div
                style={{
                  fontSize:
                    "12px",
                  color:
                    "#64748B",
                }}
              >
                ID:
                {
                  patient.id
                }
              </div>
            </div>

            <div>
              <button
                onClick={() =>
                  setSelectedPatient(
                    patient
                  )
                }
              >
                View
              </button>

              <button
                style={{
                  marginLeft:
                    "10px",
                }}
              >
                Edit
              </button>

              <button
                style={{
                  marginLeft:
                    "10px",
                }}
                onClick={() =>
                  onDelete(
                    patient.id
                  )
                }
              >
                Delete
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default PatientList;