import "./StudentCard.css";

function StudentCard({ name, course, isActive, hasCertificate }) {
  let statusMessage;

  if (isActive) {
    statusMessage = "Student is Active";
  } else {
    statusMessage = "Student is Inactive";
  }

  return (
    <>
      <div className="student-card">
        <div className="card-top">
          <div className="avatar">
            {name.charAt(0)}
          </div>

          <div>
            <h3>{name}</h3>
            <p className="course">{course}</p>
          </div>
        </div>

        <div className="status-section">
          <span
            className={`status-dot ${isActive ? "active" : "inactive"}`}
          ></span>

          <span>{statusMessage}</span>
        </div>

        <div className="card-footer">
          <span>
            Status:
            <strong className={isActive ? "active-text" : "inactive-text"}>
              {isActive ? " Active" : " Inactive"}
            </strong>
          </span>

          {hasCertificate && (
            <span className="certificate">Certificate</span>
          )}
        </div>
      </div>
    </>
  );
}

export default StudentCard;