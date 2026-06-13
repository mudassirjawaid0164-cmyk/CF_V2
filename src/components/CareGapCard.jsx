function CareGapCard() {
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
        Care Gaps
      </h3>

      <GapRow
        label="Preventive Care"
        value="32"
      />

      <GapRow
        label="Screenings Due"
        value="15"
      />

      <GapRow
        label="Vaccinations"
        value="8"
      />

      <GapRow
        label="Follow Ups"
        value="12"
      />

      <button
        style={buttonStyle}
      >
        View Care Gaps
      </button>
    </div>
  );
}

function GapRow({
  label,
  value,
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        padding: "10px 0",
      }}
    >
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

const buttonStyle = {
  marginTop: "15px",
  width: "100%",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "#D97706",
  color: "white",
  cursor: "pointer",
};

export default CareGapCard;