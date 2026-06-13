import { useState } from "react";

function AddPatientForm({
  onSavePatient,
}) {

  const [patient, setPatient] =
    useState({

      // Demographics

      id: "",
      name: "",
      age: "",
      gender: "",
      diagnosis: "",

      height: "",
      weight: "",

      // Clinical History

      comorbidities: "",
      previousAdmissions: "",

      // Vitals

      heartRate: "",
      respRate: "",
      spo2: "",
      temp: "",
      systolicBP: "",

      // Labs

      wbc: "",
      creatinine: "",
      albumin: "",

      // Medications

      medications: "",
    });

  const handleChange = (
    e
  ) => {

    setPatient({
      ...patient,
      [e.target.name]:
        e.target.value,
    });

  };

  const handleSave = () => {

    if (
      !patient.id ||
      !patient.name
    ) {

      alert(
        "Patient ID and Name are required"
      );

      return;
    }

    const formattedPatient = {

      id: patient.id,

      name: patient.name,

      age: Number(
        patient.age
      ),

      gender:
        patient.gender,

      diagnosis:
        patient.diagnosis,

      height: Number(
        patient.height
      ),

      weight: Number(
        patient.weight
      ),

      comorbidities:
        Number(
          patient.comorbidities
        ),

      previousAdmissions:
        Number(
          patient.previousAdmissions
        ),

      vitals: {

        heartRate:
          Number(
            patient.heartRate
          ),

        respRate:
          Number(
            patient.respRate
          ),

        spo2:
          Number(
            patient.spo2
          ),

        temp:
          Number(
            patient.temp
          ),

        systolicBP:
          Number(
            patient.systolicBP
          ),

      },

      labs: {

        wbc:
          Number(
            patient.wbc
          ),

        creatinine:
          Number(
            patient.creatinine
          ),

        albumin:
          Number(
            patient.albumin
          ),

      },

      medications:
        patient.medications
          .split(",")
          .map(
            (m) =>
              m.trim()
          )
          .filter(
            (m) =>
              m !== ""
          ),

    };

    onSavePatient(
      formattedPatient
    );

    alert(
      "Patient Added Successfully"
    );

  };

  return (

    <div
      style={{
        background:
          "#FFFFFF",
        padding: "25px",
        borderRadius:
          "16px",
        marginBottom:
          "20px",
        boxShadow:
          "0 2px 8px rgba(0,0,0,0.08)",
      }}
    >

      <h2>
        New Patient Intake
      </h2>

      {/* Demographics */}

      <h3>
        Demographics
      </h3>

      <div style={gridStyle}>

        <input
          name="id"
          placeholder="MRN"
          value={patient.id}
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="name"
          placeholder="Patient Name"
          value={patient.name}
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="age"
          placeholder="Age"
          value={patient.age}
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <select
          name="gender"
          value={
            patient.gender
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        >

          <option value="">
            Select Gender
          </option>

          <option value="Male">
            Male
          </option>

          <option value="Female">
            Female
          </option>

        </select>

        <input
          name="diagnosis"
          placeholder="Primary Diagnosis"
          value={
            patient.diagnosis
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="height"
          placeholder="Height (cm)"
          value={
            patient.height
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="weight"
          placeholder="Weight (kg)"
          value={
            patient.weight
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

      </div>

      {/* Clinical */}

      <h3
        style={{
          marginTop:
            "25px",
        }}
      >
        Clinical History
      </h3>

      <div style={gridStyle}>

        <input
          name="comorbidities"
          placeholder="Comorbidities Count"
          value={
            patient.comorbidities
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="previousAdmissions"
          placeholder="Previous Admissions"
          value={
            patient.previousAdmissions
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

      </div>

      {/* Vitals */}

      <h3
        style={{
          marginTop:
            "25px",
        }}
      >
        Vitals
      </h3>

      <div style={gridStyle}>

        <input
          name="heartRate"
          placeholder="Heart Rate"
          value={
            patient.heartRate
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="respRate"
          placeholder="Respiratory Rate"
          value={
            patient.respRate
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="spo2"
          placeholder="SpO2 (%)"
          value={
            patient.spo2
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="temp"
          placeholder="Temperature"
          value={
            patient.temp
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="systolicBP"
          placeholder="Systolic BP"
          value={
            patient.systolicBP
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

      </div>

      {/* Labs */}

      <h3
        style={{
          marginTop:
            "25px",
        }}
      >
        Laboratory
      </h3>

      <div style={gridStyle}>

        <input
          name="wbc"
          placeholder="WBC"
          value={patient.wbc}
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="creatinine"
          placeholder="Creatinine"
          value={
            patient.creatinine
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

        <input
          name="albumin"
          placeholder="Albumin"
          value={
            patient.albumin
          }
          onChange={
            handleChange
          }
          style={inputStyle}
        />

      </div>

      {/* Medications */}

      <h3
        style={{
          marginTop:
            "25px",
        }}
      >
        Medications
      </h3>

      <input
        name="medications"
        placeholder="Aspirin, Warfarin, Metformin"
        value={
          patient.medications
        }
        onChange={
          handleChange
        }
        style={inputStyle}
      />

      <button
        style={{
          marginTop:
            "25px",
          background:
            "#0D9488",
          color:
            "white",
          border: "none",
          padding:
            "12px 24px",
          borderRadius:
            "8px",
          cursor:
            "pointer",
        }}
        onClick={
          handleSave
        }
      >

        Save Patient

      </button>

    </div>

  );

}

const gridStyle = {
  display: "grid",
  gridTemplateColumns:
    "1fr 1fr",
  gap: "15px",
};

const inputStyle = {
  padding: "12px",
  border:
    "1px solid #CBD5E1",
  borderRadius:
    "8px",
  width: "100%",
};

export default AddPatientForm;