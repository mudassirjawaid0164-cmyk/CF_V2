export function calculateNEWS2(
  vitals
) {

  if (!vitals) {

    return {
      score: 0,
      level: "LOW",
      color: "#16A34A",
    };

  }

  let score = 0;

  // Respiratory Rate

  if (
    vitals.respRate >= 25
  ) {

    score += 3;

  }

  else if (
    vitals.respRate >= 21
  ) {

    score += 2;

  }

  // SpO2

  if (
    vitals.spo2 <= 91
  ) {

    score += 3;

  }

  else if (
    vitals.spo2 <= 93
  ) {

    score += 2;

  }

  // Temperature

  if (
    vitals.temp >= 39
  ) {

    score += 2;

  }

  else if (
    vitals.temp <= 35
  ) {

    score += 3;

  }

  // Blood Pressure

  if (
    vitals.systolicBP <= 90
  ) {

    score += 3;

  }

  else if (
    vitals.systolicBP <= 100
  ) {

    score += 2;

  }

  // Heart Rate

  if (
    vitals.heartRate >= 131
  ) {

    score += 3;

  }

  else if (
    vitals.heartRate >= 111
  ) {

    score += 2;

  }

  let level =
    "LOW";

  let color =
    "#16A34A";

  if (score >= 7) {

    level =
      "HIGH";

    color =
      "#DC2626";

  }

  else if (
    score >= 5
  ) {

    level =
      "MEDIUM";

    color =
      "#EA580C";

  }

  else if (
    score >= 3
  ) {

    level =
      "LOW-MODERATE";

    color =
      "#D97706";

  }

  return {

    score,

    level,

    color,

  };

}