function QuickActions() {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        marginTop: "20px",
      }}
    >
      <h3>Quick Actions</h3>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        <button>
          Search Patients
        </button>

        <button>
          New Encounter
        </button>

        <button>
          Order Lab Test
        </button>

        <button>
          Send Message
        </button>

        <button>
          Generate Report
        </button>

        <button>
          Clinical Guidelines
        </button>
      </div>
    </div>
  );
}

export default QuickActions;