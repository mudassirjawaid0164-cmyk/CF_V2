import { useState } from "react";

function IntelligenceCenter() {

  const [activeSection, setActiveSection] =
    useState(null);

  return (
    <div>

      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        Intelligence Center
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "1fr 1fr",
          gap: "20px",
        }}
      >

        <IntelCard
          title="Clinical Risk"
          count="3"
          onClick={() =>
            setActiveSection(
              "risk"
            )
          }
        />

        <IntelCard
          title="CDI Opportunities"
          count="4"
          onClick={() =>
            setActiveSection(
              "cdi"
            )
          }
        />

        <IntelCard
          title="Care Gaps"
          count="8"
          onClick={() =>
            setActiveSection(
              "caregaps"
            )
          }
        />

        <IntelCard
          title="Discharge Planning"
          count="2"
          onClick={() =>
            setActiveSection(
              "discharge"
            )
          }
        />

      </div>

      {activeSection ===
        "risk" && (
        <DetailCard
          title="Clinical Risk"
        >
          ⚠ High
          Deterioration Risk
          <br />
          ⚠ Sepsis Watch
          <br />
          ⚠ High
          Readmission Risk
        </DetailCard>
      )}

      {activeSection ===
        "cdi" && (
        <DetailCard
          title="CDI Opportunities"
        >
          ⚠ Acute Kidney
          Injury
          <br />
          ⚠ Malnutrition
          <br />
          ⚠ Respiratory
          Failure
        </DetailCard>
      )}

      {activeSection ===
        "caregaps" && (
        <DetailCard
          title="Care Gaps"
        >
          ⚠ Colonoscopy Due
          <br />
          ⚠ A1C Needed
          <br />
          ⚠ Flu Vaccine Due
        </DetailCard>
      )}

      {activeSection ===
        "discharge" && (
        <DetailCard
          title="Discharge Planning"
        >
          Predicted
          Disposition:
          Rehab
          <br />
          <br />
          ✓ PT Evaluation
          <br />
          ✓ Home Oxygen
          Evaluation
        </DetailCard>
      )}

    </div>
  );
}

function IntelCard({
  title,
  count,
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      style={{
        background: "#FFFFFF",
        padding: "25px",
        borderRadius: "16px",
        cursor: "pointer",
        boxShadow:
          "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >
      <h3>{title}</h3>

      <div
        style={{
          fontSize: "28px",
          fontWeight: "700",
          color: "#0D9488",
        }}
      >
        {count}
      </div>
    </div>
  );
}

function DetailCard({
  title,
  children,
}) {
  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "20px",
        borderRadius: "16px",
        marginTop: "20px",
      }}
    >
      <h3>{title}</h3>

      <div
        style={{
          lineHeight: "2",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default IntelligenceCenter;