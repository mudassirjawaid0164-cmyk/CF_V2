import {
  generateRecommendations,
} from "../intelligence/recommendationEngine";

function AIRecommendations() {
  const patient = {
    age: 76,

    comorbidities: 4,

    previousAdmissions: 3,

    diabetes: true,

    a1c: false,

    colonoscopy: false,

    fluVaccine: false,

    mobility: "Poor",

    vitals: {
      respRate: 24,
      spo2: 92,
      temp: 38,
      systolicBP: 95,
      heartRate: 120,
    },
  };

  const recommendations =
    generateRecommendations(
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
      <h3>
        AI Clinical Guidance
      </h3>

      {recommendations.map(
        (
          recommendation,
          index
        ) => (
          <div
            key={index}
            style={{
              padding:
                "10px",
              marginTop:
                "10px",
              background:
                "#FEF3C7",
              borderRadius:
                "8px",
            }}
          >
            ⚠ {
              recommendation
            }
          </div>
        )
      )}
    </div>
  );
}

export default AIRecommendations;