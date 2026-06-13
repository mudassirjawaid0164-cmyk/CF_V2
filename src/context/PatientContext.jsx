import {
  createContext,
  useState,
} from "react";

export const PatientContext =
  createContext();

export function PatientProvider({
  children,
}) {

  const [patients, setPatients] =
    useState([]);

  const [
    selectedPatient,
    setSelectedPatient,
  ] = useState(null);

  const [
    intelligenceResults,
    setIntelligenceResults,
  ] = useState([]);

  return (
    <PatientContext.Provider
      value={{
        patients,
        setPatients,

        selectedPatient,
        setSelectedPatient,

        intelligenceResults,
        setIntelligenceResults,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
}