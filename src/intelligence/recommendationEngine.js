import { calculateNEWS2 }
from "./news2";

import { calculateReadmissionRisk }
from "./readmissionRisk";

import { detectCareGaps }
from "./careGapEngine";

import { predictDisposition }
from "./dispositionPrediction";

export function generateRecommendations(
  patient
) {
  const recommendations = [];

  const news =
    calculateNEWS2(
      patient.vitals
    );

  if (news >= 7) {
    recommendations.push(
      "High Deterioration Risk"
    );
  }

  const readmission =
    calculateReadmissionRisk(
      patient
    );

  if (
    readmission ===
    "High"
  ) {
    recommendations.push(
      "High Readmission Risk"
    );
  }

  const gaps =
    detectCareGaps(
      patient
    );

  gaps.forEach((gap) =>
    recommendations.push(
      gap
    )
  );

  const disposition =
    predictDisposition(
      patient
    );

  if (
    disposition ===
    "Rehab"
  ) {
    recommendations.push(
      "PT Evaluation Recommended"
    );
  }

  return recommendations;
}