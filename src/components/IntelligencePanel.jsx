import {
  calculateNEWS2,
} from "../intelligence/news2";

function IntelligencePanel() {
  const news =
    calculateNEWS2({
      respRate: 24,
      spo2: 92,
      temp: 38,
      systolicBP: 95,
      heartRate: 120,
    });

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "16px",
      }}
    >
      <h3>
        Clinical Intelligence
      </h3>

      <p>
        NEWS2 Score: {news}
      </p>
    </div>
  );
}

export default IntelligencePanel;