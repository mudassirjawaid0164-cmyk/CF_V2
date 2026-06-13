export function detectCDIOpportunities(
  patient
) {
  const opportunities = [];

  // Acute Kidney Injury

  if (
    patient.creatinine >= 2.0
  ) {
    opportunities.push(
      "Consider Acute Kidney Injury documentation"
    );
  }

  // Malnutrition

  if (
    patient.bmi < 18.5
  ) {
    opportunities.push(
      "Evaluate for Malnutrition"
    );
  }

  // Sepsis

  if (
    patient.wbc > 12000 &&
    patient.temp > 38
  ) {
    opportunities.push(
      "Evaluate for Sepsis"
    );
  }

  // Respiratory Failure

  if (
    patient.spo2 < 90
  ) {
    opportunities.push(
      "Evaluate Respiratory Failure"
    );
  }

  return opportunities;
}