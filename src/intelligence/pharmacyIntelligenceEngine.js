export function analyzeMedications(
  patient
) {
  const alerts = [];

  const meds =
    patient.medications || [];

  // Warfarin + Aspirin

  if (
    meds.includes("Warfarin") &&
    meds.includes("Aspirin")
  ) {
    alerts.push(
      "Bleeding Risk: Warfarin + Aspirin"
    );
  }

  // ACE + Potassium

  if (
    meds.includes("Lisinopril") &&
    meds.includes("Potassium")
  ) {
    alerts.push(
      "Hyperkalemia Risk"
    );
  }

  // Renal Dose Adjustment

  if (
    patient.egfr < 30
  ) {
    alerts.push(
      "Renal Dose Adjustment Recommended"
    );
  }

  // Beers Criteria

  if (
    patient.age > 65 &&
    meds.includes("Diphenhydramine")
  ) {
    alerts.push(
      "Potentially Inappropriate Medication (Beers Criteria)"
    );
  }

  return alerts;
}