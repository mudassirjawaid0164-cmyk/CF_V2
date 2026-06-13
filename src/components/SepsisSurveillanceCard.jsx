import {
  detectSepsis,
} from "../intelligence/sepsisSurveillanceEngine";

function SepsisSurveillanceCard() {

  const patient = {
    temp: 39.1,
    hr: 118,
    rr: 26,
    wbc: 14500,
    sbp: 88,
    lactate: 3.2,
  };

  const alerts =
    detectSepsis(patient);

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
        Sepsis Surveillance
      </h3>

      {alerts.length === 0 && (
        <div>
          No Sepsis Concerns
        </div>
      )}

      {alerts.map(
        (alert, index) => (
          <div
            key={index}
            style={{
              background:
                "#FEE2E2",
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

export default SepsisSurveillanceCard;