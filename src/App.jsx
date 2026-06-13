import { useState } from "react";

import LoginScreen from "./pages/LoginScreen";
import WorkspaceSelection from "./pages/WorkspaceSelection";
import Dashboard from "./pages/Dashboard";

function App() {
  const [page, setPage] =
    useState("login");

  const [patients, setPatients] =
    useState([
      {
        id: "P001",
        name: "John Smith",
      },
      {
        id: "P002",
        name: "Mary Johnson",
      },
      {
        id: "P003",
        name: "Robert Williams",
      },
    ]);

  if (page === "login") {
    return (
      <LoginScreen
        onLogin={() =>
          setPage("workspace")
        }
      />
    );
  }

  if (page === "workspace") {
    return (
      <WorkspaceSelection
        onContinue={() =>
          setPage("dashboard")
        }
      />
    );
  }

  return (
    <Dashboard
      patients={patients}
      setPatients={setPatients}
    />
  );
}

export default App;