import {
  useState,
  useContext,
  useEffect,
} from "react";

import PatientToolbar from "../components/PatientToolbar";
import PatientList from "../components/PatientList";
import AddPatientForm from "../components/AddPatientForm";
import PatientTabs from "../components/PatientTabs";

import {
  PatientContext,
} from "../context/PatientContext";

function PatientRecord() {

  const [showForm, setShowForm] =
    useState(false);

  const {
    patients,
    setPatients,
    selectedPatient,
    setSelectedPatient,
  } = useContext(
    PatientContext
  );

  useEffect(() => {

    if (patients.length === 0) {

      setPatients([

        {
          id: "P001",

          name: "John Smith",

          age: 67,

          gender: "Male",

          diagnosis:
            "CHF Exacerbation",

          comorbidities: 4,

          previousAdmissions: 3,

          vitals: {
            heartRate: 120,
            respRate: 26,
            spo2: 88,
            temp: 39,
            systolicBP: 90,
          },

          labs: {
            wbc: 15000,
            creatinine: 2.4,
            albumin: 2.8,
          },

          medications: [
            "Warfarin",
            "Aspirin",
          ],
        },

        {
          id: "P002",

          name: "Mary Johnson",

          age: 58,

          gender: "Female",

          diagnosis: "COPD",

          comorbidities: 2,

          previousAdmissions: 1,

          vitals: {
            heartRate: 95,
            respRate: 20,
            spo2: 94,
            temp: 37,
            systolicBP: 125,
          },

          labs: {
            wbc: 8000,
            creatinine: 1.0,
            albumin: 3.8,
          },

          medications: [
            "Albuterol",
          ],
        },

        {
          id: "P003",

          name:
            "Robert Williams",

          age: 72,

          gender: "Male",

          diagnosis:
            "Diabetes",

          comorbidities: 5,

          previousAdmissions: 4,

          vitals: {
            heartRate: 110,
            respRate: 24,
            spo2: 91,
            temp: 38.2,
            systolicBP: 100,
          },

          labs: {
            wbc: 14000,
            creatinine: 2.2,
            albumin: 2.9,
          },

          medications: [
            "Metformin",
            "Aspirin",
          ],
        },

      ]);
    }

  }, []);

  const addPatient = (
    newPatient
  ) => {

    const completePatient = {

      ...newPatient,

      comorbidities:
        newPatient.comorbidities || 0,

      previousAdmissions:
        newPatient.previousAdmissions || 0,

      vitals: {
        heartRate: 80,
        respRate: 18,
        spo2: 98,
        temp: 37,
        systolicBP: 120,
      },

      labs: {
        wbc: 8000,
        creatinine: 1.0,
        albumin: 4.0,
      },

      medications: [],
    };

    setPatients([
      ...patients,
      completePatient,
    ]);

    setShowForm(false);
  };

  const deletePatient = (
    id
  ) => {

    setPatients(
      patients.filter(
        (patient) =>
          patient.id !== id
      )
    );

    if (
      selectedPatient &&
      selectedPatient.id === id
    ) {
      setSelectedPatient(
        null
      );
    }
  };

  return (
    <div
      style={{
        padding: "24px",
        background: "#F8FAFC",
      }}
    >

      <PatientToolbar
        onAddPatient={() =>
          setShowForm(true)
        }
      />

      {showForm && (
        <AddPatientForm
          onSavePatient={
            addPatient
          }
        />
      )}

      <PatientList
        patients={patients}
        onDelete={
          deletePatient
        }
      />

      <PatientTabs />

    </div>
  );
}

export default PatientRecord;