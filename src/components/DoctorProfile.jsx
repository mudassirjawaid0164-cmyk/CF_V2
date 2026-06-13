function DoctorProfile() {
  return (
    <div
      style={{
        background: "#FFFFFF",
        borderRadius: "16px",
        padding: "20px",
        marginBottom: "20px",
      }}
    >
      <h3>Dr. Muhammad Rahim</h3>

      <p>Primary Care Physician</p>

      <div
        style={{
          display: "flex",
          gap: "50px",
          marginTop: "15px",
        }}
      >
        <div>
          <strong>Patients</strong>
          <br />
          1,248
        </div>

        <div>
          <strong>Today's Visits</strong>
          <br />
          18
        </div>

        <div>
          <strong>Unread Messages</strong>
          <br />
          6
        </div>

        <div>
          <strong>Clinical Alerts</strong>
          <br />
          12
        </div>
      </div>
    </div>
  );
}

export default DoctorProfile;