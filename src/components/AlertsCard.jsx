function AlertsCard() {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        boxShadow:
          "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <h3
        style={{
          marginTop: 0,
        }}
      >
        Clinical Alerts
      </h3>

      <AlertItem
        text="Critical Lab Result"
      />

      <AlertItem
        text="Medication Interaction"
      />

      <AlertItem
        text="Sepsis Watch Patient"
      />

      <AlertItem
        text="Overdue Follow Up"
      />

      <button
        style={buttonStyle}
      >
        View Alerts
      </button>
    </div>
  );
}

function AlertItem({
  text,
}) {
  return (
    <div
      style={{
        padding: "10px 0",
        borderBottom:
          "1px solid #E2E8F0",
      }}
    >
      ⚠ {text}
    </div>
  );
}

const buttonStyle = {
  marginTop: "15px",
  width: "100%",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "#DC2626",
  color: "white",
  cursor: "pointer",
};

export default AlertsCard;