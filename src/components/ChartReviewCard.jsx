import {
  runClinicalIntelligence,
} from "../intelligence/intelligenceHub";

import {
  generateChartReview,
} from "../intelligence/chartReviewAgent";

function ChartReviewCard() {

  const patient = {
    diagnosis:
      "CHF Exacerbation",

    age: 76,

    diabetes: true,

    a1c: false,

    colonoscopy: false,

    fluVaccine: false,

    comorbidities: 4,

    previousAdmissions: 3,

    creatinine: 2.3,

    bmi: 17,

    wbc: 14500,

    temp: 39,

    spo2: 88,

    egfr: 24,

    medications: [
      "Warfarin",
      "Aspirin",
    ],

    vitals: {
      respRate: 25,
      spo2: 88,
      temp: 39,
      systolicBP: 85,
      heartRate: 132,
    },
  };

  const findings =
    runClinicalIntelligence(
      patient
    );

  const summary =
    generateChartReview(
      patient,
      findings
    );

  return (
    <div
      style={{
        background: "#FFFFFF",
        padding: "20px",
        borderRadius: "16px",
        marginBottom: "20px",
      }}
    >
      <h2>
        AI Chart Review
      </h2>

      <div
        style={{
          background:
            "#F8FAFC",
          padding: "15px",
          borderRadius:
            "10px",
          marginTop: "10px",
        }}
      >
        {summary}
      </div>
    </div>
  );
}

export default ChartReviewCard;