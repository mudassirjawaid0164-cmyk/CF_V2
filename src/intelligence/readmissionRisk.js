export function calculateReadmissionRisk(
  patient
) {
  let score = 0;

  if (patient.age > 65)
    score += 2;

  if (
    patient.comorbidities > 3
  )
    score += 3;

  if (
    patient.previousAdmissions >
    2
  )
    score += 4;

  if (score >= 7)
    return "High";

  if (score >= 4)
    return "Moderate";

  return "Low";
}