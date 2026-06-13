import {
  Button,
} from "@mui/material";

function TopBar() {
  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "20px",
        display: "flex",
        justifyContent:
          "space-between",
        alignItems: "center",
      }}
    >
      <div>
        <h1
          style={{
            margin: 0,
            color: "#0F172A",
          }}
        >
          Physician Workspace
        </h1>

        <p
          style={{
            margin: 0,
            color: "#64748B",
          }}
        >
          Clinical Command Center
        </p>
      </div>

      <Button
        variant="outlined"
      >
        Sign Out
      </Button>
    </div>
  );
}

export default TopBar;