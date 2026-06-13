export function predictDisposition(
  patient
) {
  if (
    patient.age > 80
  )
    return "SNF";

  if (
    patient.mobility ===
    "Poor"
  )
    return "Rehab";

  return "Home";
}