import {
  Dashboard,
  People,
  Description,
  Warning,
  Group,
  Analytics,
  Mail,
  Settings,
  Assignment,
  Medication,
  Science,
  SupportAgent,
} from "@mui/icons-material";

function Sidebar({ setSelectedPage }) {
  return (
    <div
      style={{
        width: "270px",
        background: "#FFFFFF",
        borderRight: "1px solid #E2E8F0",
        padding: "20px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <h2
        style={{
          marginBottom: "25px",
          color: "#0F172A",
        }}
      >
        Cogniflow
      </h2>

      <MenuItem
        icon={<Dashboard />}
        text="Overview"
          onClick={() =>
            setSelectedPage("overview")
  }
      />

      <MenuItem
        icon={<People />}
        text="Patients"
          onClick={() =>
            setSelectedPage("patients")
  }
      />

      <MenuItem
        icon={<Description />}
        text="Encounters"
      />

      <MenuItem
        icon={<Warning />}
        text="Care Gaps"
        badge="8"
      />

      <MenuItem
        icon={<Warning />}
        text="Clinical Alerts"
        badge="12"
      />

      <MenuItem
        icon={<Group />}
        text="Care Team"
      />

      <MenuItem
        icon={<Medication />}
        text="Medications"
      />

      <MenuItem
        icon={<Science />}
        text="Laboratory"
      />

      <MenuItem
        icon={<Assignment />}
        text="Documentation"
      />

      <MenuItem
        icon={<Analytics />}
        text="Reports & Analytics"
      />

      <MenuItem
        icon={<Mail />}
        text="Messages"
        badge="6"
      />

      <MenuItem
        icon={<Settings />}
        text="Settings"
      />

      <div
        style={{
          marginTop: "auto",
          background: "#0D9488",
          color: "white",
          borderRadius: "12px",
          padding: "15px",
        }}
      >
        <SupportAgent />

        <div
          style={{
            marginTop: "10px",
            fontWeight: 600,
          }}
        >
          Need Help?
        </div>

        <div
          style={{
            fontSize: "12px",
          }}
        >
          Access Support Center
        </div>
      </div>
    </div>
  );
}

function MenuItem({
  icon,
  text,
  badge,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent:
          "space-between",
        padding: "12px",
        marginBottom: "8px",
        borderRadius: "10px",
        cursor: "pointer",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
        }}
      >
        {icon}
        {text}
      </div>

      {badge && (
        <div
          style={{
            background: "#F59E0B",
            color: "white",
            borderRadius: "20px",
            minWidth: "24px",
            textAlign: "center",
            fontSize: "12px",
            padding: "2px 6px",
          }}
        >
          {badge}
        </div>
      )}
    </div>
  );
}

export default Sidebar;