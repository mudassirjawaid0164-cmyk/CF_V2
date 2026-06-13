export function predictLOS(
  patient
) {
  let days = 3;

  if (patient.age > 70)
    days += 2;

  if (
    patient.comorbidities > 2
  )
    days += 2;

  if (
    patient.diagnosis ===
    "CHF"
  )
    days += 1;

  return days;
}