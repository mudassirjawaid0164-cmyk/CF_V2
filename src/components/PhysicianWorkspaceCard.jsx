import {
  runClinicalIntelligence,
} from "../intelligence/intelligenceHub";

function PhysicianWorkspaceCard() {

  const patient = {
    age: 76,

    diabetes: true,

    a1c: false,

    colonoscopy: false,

    fluVaccine: false,

    comorbidities: 4,

    previousAdmissions: 3,

    creatinine: 2.3,

    bmi: 17,

    wbc: 14500,

    temp: 39,

    spo2: 88,

    egfr: 24,

    medications: [
      "Warfarin",
      "Aspirin",
    ],

    vitals: {
      respRate: 25,
      spo2: 88,
      temp: 39,
      systolicBP: 85,
      heartRate: 132,
    },
  };

  const findings =
    runClinicalIntelligence(
      patient
    );

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "20px",
      }}
    >
      <h2>
        Physician Workspace
      </h2>

      <p>
        Hidden Depth,
        Clean Surface
      </p>

      {findings.map(
        (
          item,
          index
        ) => (
          <div
            key={index}
            style={{
              marginTop:
                "10px",
              padding:
                "12px",
              background:
                "#F8FAFC",
              borderLeft:
                "4px solid #0D9488",
            }}
          >
            <strong>
              {
                item.type
              }
            </strong>

            <br />

            {
              item.message
            }
          </div>
        )
      )}
    </div>
  );
}

export default PhysicianWorkspaceCard;