function WorkloadCard() {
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
        Today's Schedule
      </h3>

      <div
        style={{
          marginTop: "15px",
        }}
      >
        <ScheduleRow
          time="09:00"
          patient="John Smith"
        />

        <ScheduleRow
          time="09:30"
          patient="Mary Johnson"
        />

        <ScheduleRow
          time="10:00"
          patient="Robert Williams"
        />

        <ScheduleRow
          time="10:30"
          patient="David Brown"
        />
      </div>

      <button
        style={buttonStyle}
      >
        View Schedule
      </button>
    </div>
  );
}

function ScheduleRow({
  time,
  patient,
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        padding: "10px 0",
        borderBottom:
          "1px solid #E2E8F0",
      }}
    >
      <span>{time}</span>
      <span>{patient}</span>
    </div>
  );
}

const buttonStyle = {
  marginTop: "15px",
  width: "100%",
  padding: "10px",
  border: "none",
  borderRadius: "8px",
  background: "#0D9488",
  color: "white",
  cursor: "pointer",
};

export default WorkloadCard;