export function generateChartReview(
  patient,
  findings
) {
  let summary = "";

  summary +=
    `Patient admitted with ${patient.diagnosis}. `;

  if (
    findings.some(
      (f) =>
        f.message.includes(
          "Sepsis"
        )
    )
  ) {
    summary +=
      "Patient demonstrates concerning sepsis indicators. ";
  }

  if (
    findings.some(
      (f) =>
        f.message.includes(
          "Readmission"
        )
    )
  ) {
    summary +=
      "Readmission risk remains elevated. ";
  }

  if (
    findings.some(
      (f) =>
        f.message.includes(
          "Kidney"
        )
    )
  ) {
    summary +=
      "Renal function requires review. ";
  }

  summary +=
    "Clinical attention is recommended.";

  return summary;
}