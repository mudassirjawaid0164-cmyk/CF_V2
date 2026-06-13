import { useState } from "react";

import Sidebar from "../components/Sidebar";
import TopBar from "../components/TopBar";

import DoctorSummary from "../components/DoctorSummary";

import WorkloadCard from "../components/WorkloadCard";
import CareGapCard from "../components/CareGapCard";
import AlertsCard from "../components/AlertsCard";

import QuickActions from "../components/QuickActions";

import IntelligenceCenterCard from "../components/IntelligenceCenterCard";

import PatientRecord from "./PatientRecord";

function Dashboard({
  patients,
  setPatients,
}) {
  const [
    selectedPage,
    setSelectedPage,
  ] = useState("overview");

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#F8FAFC",
      }}
    >
      <Sidebar
        setSelectedPage={
          setSelectedPage
        }
      />

      <div
        style={{
          flex: 1,
          padding: "24px",
        }}
      >
        {/* OVERVIEW PAGE */}

        {selectedPage ===
          "overview" && (
          <>
            <TopBar />

            <DoctorSummary
              patients={
                patients
              }
            />

            <IntelligenceCenterCard />

            <div
              style={{
                display:
                  "grid",
                gridTemplateColumns:
                  "1fr 1fr 1fr",
                gap: "20px",
                marginBottom:
                  "20px",
              }}
            >
              <WorkloadCard />

              <CareGapCard />

              <AlertsCard />
            </div>

            <QuickActions />
          </>
        )}

        {/* PATIENT PAGE */}

        {selectedPage ===
          "patients" && (
          <PatientRecord
            patients={
              patients
            }
            setPatients={
              setPatients
            }
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;