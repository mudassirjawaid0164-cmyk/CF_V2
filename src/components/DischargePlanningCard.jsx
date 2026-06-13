import {
  generateDischargePlan,
} from "../intelligence/dischargePlanningEngine";

function DischargePlanningCard() {

  const patient = {
    age: 84,
    mobility: "Poor",
    oxygenRequired: true,
    livesAlone: true,
  };

  const result =
    generateDischargePlan(
      patient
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
        Discharge Planning
      </h3>

      <div
        style={{
          marginBottom: "15px",
        }}
      >
        <strong>
          Predicted Disposition:
        </strong>

        <br />

        {result.disposition}
      </div>

      <div>
        <strong>
          Recommended Actions
        </strong>

        {result.recommendations.map(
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
                  "10px",
                background:
                  "#DCFCE7",
                borderRadius:
                  "8px",
              }}
            >
              ✓ {item}
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default DischargePlanningCard;