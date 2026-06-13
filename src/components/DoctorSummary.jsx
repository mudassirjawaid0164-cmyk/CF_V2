function DoctorSummary() {

  const cardStyle = {
    background: "#FFFFFF",
    borderRadius: "16px",
    padding: "15px",
    textAlign: "center",
    boxShadow:
      "0 2px 8px rgba(0,0,0,0.08)",
  };

  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "20px",
        boxShadow:
          "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "2fr 1fr 1fr 1fr 1fr",
          gap: "15px",
          alignItems: "center",
        }}
      >

        {/* Physician */}

        <div
          style={{
            textAlign: "left",
          }}
        >
          <div
            style={{
              fontSize: "22px",
              fontWeight: "700",
              color: "#0F172A",
            }}
          >
            Dr. Muhammad Rahim
          </div>

          <div
            style={{
              color: "#64748B",
              marginTop: "5px",
            }}
          >
            Primary Care Physician
          </div>
        </div>

        {/* Today's Patients */}

        <div style={cardStyle}>
          <div
            style={{
              fontSize: "12px",
              color: "#64748B",
            }}
          >
            TODAY'S PATIENTS
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: "700",
              color: "#0D9488",
            }}
          >
            18
          </div>
        </div>

        {/* Messages */}

        <div style={cardStyle}>
          <div
            style={{
              fontSize: "12px",
              color: "#64748B",
            }}
          >
            MESSAGES
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: "700",
              color: "#2563EB",
            }}
          >
            6
          </div>
        </div>

        {/* Alerts */}

        <div style={cardStyle}>
          <div
            style={{
              fontSize: "12px",
              color: "#64748B",
            }}
          >
            ALERTS
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: "700",
              color: "#DC2626",
            }}
          >
            12
          </div>
        </div>

        {/* Care Gaps */}

        <div style={cardStyle}>
          <div
            style={{
              fontSize: "12px",
              color: "#64748B",
            }}
          >
            CARE GAPS
          </div>

          <div
            style={{
              fontSize: "26px",
              fontWeight: "700",
              color: "#D97706",
            }}
          >
            8
          </div>
        </div>

      </div>

    </div>
  );
}

export default DoctorSummary;