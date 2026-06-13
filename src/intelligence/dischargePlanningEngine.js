export function generateDischargePlan(
  patient
) {
  const recommendations = [];

  let disposition =
    "Home";

  if (
    patient.age > 80
  ) {
    disposition = "SNF";
  }

  if (
    patient.mobility ===
    "Poor"
  ) {
    disposition = "Rehab";
  }

  if (
    patient.oxygenRequired
  ) {
    recommendations.push(
      "Home Oxygen Evaluation"
    );
  }

  if (
    patient.mobility ===
    "Poor"
  ) {
    recommendations.push(
      "PT Evaluation"
    );

    recommendations.push(
      "OT Evaluation"
    );
  }

  if (
    patient.livesAlone
  ) {
    recommendations.push(
      "Case Management Review"
    );
  }

  return {
    disposition,
    recommendations,
  };
}