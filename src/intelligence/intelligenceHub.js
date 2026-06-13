import { calculateNEWS2 }
from "./news2";

import { calculateReadmissionRisk }
from "./readmissionRisk";

import { detectCareGaps }
from "./careGapEngine";

import { detectCDIOpportunities }
from "./cdiEngine";

import { detectSepsis }
from "./sepsisSurveillanceEngine";

import { analyzeMedications }
from "./pharmacyIntelligenceEngine";

export function runClinicalIntelligence(
  patient
) {

  const findings = [];

  let riskScore = 0;

  // ==========================
  // BMI
  // ==========================

  let bmi = null;

  if (
    patient.height &&
    patient.weight
  ) {

    bmi =
      patient.weight /
      Math.pow(
        patient.height / 100,
        2
      );

    bmi =
      Number(
        bmi.toFixed(1)
      );

  }

  // ==========================
  // NEWS2
  // ==========================

  const news =
    calculateNEWS2(
      patient.vitals
    );

  riskScore +=
    news.score * 3;

  if (
    news.score >= 7
  ) {

    findings.push({

      priority: 1,

      type:
        "Clinical Risk",

      message:
        "High Deterioration Risk",

    });

  }

  // ==========================
  // Sepsis
  // ==========================

  const sepsis =
    detectSepsis(
      patient
    ) || [];

  if (
    sepsis.length > 0
  ) {

    riskScore += 25;

  }

  sepsis.forEach(
    (alert) => {

      findings.push({

        priority: 1,

        type:
          "Sepsis",

        message:
          alert,

      });

    }
  );

  // ==========================
  // Readmission
  // ==========================

  const readmission =
    calculateReadmissionRisk(
      patient
    );

  if (
    readmission ===
    "High"
  ) {

    riskScore += 20;

    findings.push({

      priority: 2,

      type:
        "Readmission",

      message:
        "High Readmission Risk",

    });

  }

  else if (
    readmission ===
    "Moderate"
  ) {

    riskScore += 10;

  }

  // ==========================
  // Care Gaps
  // ==========================

  const gaps =
    detectCareGaps(
      patient
    ) || [];

  riskScore +=
    gaps.length * 2;

  gaps.forEach(
    (gap) => {

      findings.push({

        priority: 3,

        type:
          "Care Gap",

        message:
          gap,

      });

    }
  );

  // ==========================
  // CDI
  // ==========================

  const cdi =
    detectCDIOpportunities(
      patient
    ) || [];

  riskScore +=
    cdi.length * 5;

  cdi.forEach(
    (item) => {

      findings.push({

        priority: 2,

        type:
          "CDI",

        message:
          item,

      });

    }
  );

  // ==========================
  // Pharmacy
  // ==========================

  const pharmacy =
    analyzeMedications(
      patient
    ) || [];

  riskScore +=
    pharmacy.length * 4;

  pharmacy.forEach(
    (item) => {

      findings.push({

        priority: 2,

        type:
          "Medication",

        message:
          item,

      });

    }
  );

  // ==========================
  // Risk Level
  // ==========================

  let riskLevel =
    "LOW";

  let riskColor =
    "#16A34A";

  if (
    riskScore >= 60
  ) {

    riskLevel =
      "CRITICAL";

    riskColor =
      "#DC2626";

  }

  else if (
    riskScore >= 40
  ) {

    riskLevel =
      "HIGH";

    riskColor =
      "#EA580C";

  }

  else if (
    riskScore >= 20
  ) {

    riskLevel =
      "MODERATE";

    riskColor =
      "#D97706";

  }

  return {

    findings:
      findings.sort(
        (a, b) =>
          a.priority -
          b.priority
      ),

    riskScore,

    riskLevel,

    riskColor,

    bmi,

  };

}