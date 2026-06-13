import StatCard from "./StatCard";

function StatsSection() {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
      }}
    >
      <StatCard
        title="Total Patients"
        value="1,248"
      />

      <StatCard
        title="Today's Patients"
        value="18"
      />

      <StatCard
        title="Clinical Alerts"
        value="12"
      />

      <StatCard
        title="Messages"
        value="6"
      />
    </div>
  );
}

export default StatsSection;