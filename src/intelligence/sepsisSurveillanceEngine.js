export function detectSepsis(patient) {

  const alerts = [];

  let score = 0;

  // Temperature

  if (
    patient.temp > 38 ||
    patient.temp < 36
  ) {
    score++;
  }

  // Heart Rate

  if (patient.hr > 90) {
    score++;
  }

  // Respiratory Rate

  if (patient.rr > 20) {
    score++;
  }

  // White Blood Cell

  if (
    patient.wbc > 12000 ||
    patient.wbc < 4000
  ) {
    score++;
  }

  // Hypotension

  if (
    patient.sbp < 90
  ) {
    score++;
  }

  // Lactate

  if (
    patient.lactate >= 2
  ) {
    score++;
  }

  if (score >= 2) {
    alerts.push(
      "Sepsis Watch"
    );
  }

  if (score >= 4) {
    alerts.push(
      "High Risk Sepsis"
    );
  }

  if (score >= 5) {
    alerts.push(
      "Possible Septic Shock"
    );
  }

  return alerts;
}