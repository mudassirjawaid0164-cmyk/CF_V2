export function getGuidelineRecommendations(
  patient
) {
  const recommendations = [];

  if (
    patient.diagnosis ===
    "CHF"
  ) {
    recommendations.push(
      "Evaluate Beta Blocker Therapy"
    );

    recommendations.push(
      "Evaluate ACE/ARB Therapy"
    );

    recommendations.push(
      "Monitor Daily Weight"
    );
  }

  if (
    patient.diagnosis ===
    "COPD"
  ) {
    recommendations.push(
      "Smoking Cessation Counseling"
    );

    recommendations.push(
      "Evaluate Inhaler Therapy"
    );
  }

  if (
    patient.diagnosis ===
    "Diabetes"
  ) {
    recommendations.push(
      "Check HbA1c"
    );

    recommendations.push(
      "Foot Examination Due"
    );
  }

  return recommendations;
}