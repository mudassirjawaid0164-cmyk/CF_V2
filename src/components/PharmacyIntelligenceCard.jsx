import {
  analyzeMedications,
} from "../intelligence/pharmacyIntelligenceEngine";

function PharmacyIntelligenceCard() {

  const patient = {
    age: 76,

    egfr: 24,

    medications: [
      "Warfarin",
      "Aspirin",
      "Diphenhydramine",
    ],
  };

  const alerts =
    analyzeMedications(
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
        Pharmacy Intelligence
      </h3>

      {alerts.map(
        (alert, index) => (
          <div
            key={index}
            style={{
              background:
                "#FEF3C7",
              padding: "10px",
              marginTop: "10px",
              borderRadius:
                "8px",
            }}
          >
            ⚠ {alert}
          </div>
        )
      )}
    </div>
  );
}

export default PharmacyIntelligenceCard;