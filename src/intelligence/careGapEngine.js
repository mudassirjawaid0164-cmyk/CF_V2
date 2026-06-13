export function detectCareGaps(
  patient
) {
  const gaps = [];

  if (
    patient.age > 50 &&
    !patient.colonoscopy
  ) {
    gaps.push(
      "Colonoscopy Due"
    );
  }

  if (
    patient.diabetes &&
    !patient.a1c
  ) {
    gaps.push(
      "A1C Needed"
    );
  }

  if (
    !patient.fluVaccine
  ) {
    gaps.push(
      "Flu Vaccine Due"
    );
  }

  return gaps;
}