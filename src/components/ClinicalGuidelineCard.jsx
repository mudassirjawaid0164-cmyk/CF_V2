import {
  getGuidelineRecommendations,
} from "../intelligence/clinicalGuidelineEngine";

function ClinicalGuidelineCard() {

  const patient = {
    diagnosis: "CHF",
  };

  const recommendations =
    getGuidelineRecommendations(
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
        Guideline Intelligence
      </h3>

      {recommendations.map(
        (
          recommendation,
          index
        ) => (
          <div
            key={index}
            style={{
              background:
                "#DBEAFE",
              padding: "10px",
              marginTop: "10px",
              borderRadius:
                "8px",
            }}
          >
            ✓ {recommendation}
          </div>
        )
      )}
    </div>
  );
}

export default ClinicalGuidelineCard;