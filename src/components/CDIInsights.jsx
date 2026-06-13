import {
  detectCDIOpportunities,
} from "../intelligence/cdiEngine";

function CDIInsights() {
  const patient = {
    creatinine: 2.3,
    bmi: 17.5,
    wbc: 14500,
    temp: 38.5,
    spo2: 88,
  };

  const opportunities =
    detectCDIOpportunities(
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
        CDI Intelligence
      </h3>

      {opportunities.map(
        (item, index) => (
          <div
            key={index}
            style={{
              padding: "10px",
              marginTop: "10px",
              background:
                "#FEE2E2",
              borderRadius: "8px",
            }}
          >
            ⚠ {item}
          </div>
        )
      )}
    </div>
  );
}

export default CDIInsights;