export function checkDrugInteractions(
  meds
) {
  const alerts = [];

  if (
    meds.includes(
      "Warfarin"
    ) &&
    meds.includes(
      "Aspirin"
    )
  ) {
    alerts.push(
      "Bleeding Risk"
    );
  }

  return alerts;
}