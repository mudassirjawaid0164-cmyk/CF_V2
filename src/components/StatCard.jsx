function StatCard({
  title,
  value,
}) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "20px",
        borderRadius: "16px",
        minWidth: "220px",
        flex: 1,
      }}
    >
      <div
        style={{
          color: "#64748B",
        }}
      >
        {title}
      </div>

      <h2
        style={{
          color: "#0F172A",
        }}
      >
        {value}
      </h2>
    </div>
  );
}

export default StatCard;