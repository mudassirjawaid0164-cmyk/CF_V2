function PatientToolbar({
  onAddPatient,
}) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent:
          "space-between",
        marginBottom: "20px",
      }}
    >
      <input
        placeholder="Search Patient..."
        style={{
          padding: "10px",
          width: "300px",
        }}
      />

      <button
        onClick={onAddPatient}
      >
        + Add Patient
      </button>
    </div>
  );
}

export default PatientToolbar;