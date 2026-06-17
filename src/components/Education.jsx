import { useState } from "react";

function EducationForm({ education, setEducation, setIsEditing }) {
  return (
    <div className="section-card">
      <div className="section-title">Education</div>

      <label>School:</label>
      <input
        type="text"
        className="input"
        value={education.schoolName}
        onChange={(e) =>
          setEducation({ ...education, schoolName: e.target.value })
        }
      />
      <label>Course:</label>
      <input
        type="text"
        className="input"
        value={education.courseName}
        onChange={(e) =>
          setEducation({ ...education, courseName: e.target.value })
        }
      />
      <label>Start Date:</label>
      <input
        type="date"
        className="input"
        value={education.startDate}
        onChange={(e) =>
          setEducation({ ...education, startDate: e.target.value })
        }
      />
      <label>End Date:</label>
      <input
        type="date"
        className="input"
        value={education.endDate}
        onChange={(e) =>
          setEducation({ ...education, endDate: e.target.value })
        }
      />
      <button className="btn-submit" onClick={() => setIsEditing(false)}>
        Submit
      </button>
    </div>
  );
}

function Display({ education, setIsEditing }) {
  return (
    <div className="section-card">
      <div className="section-title">Education</div>
      <p className="display-text">{education.schoolName}</p>
      <p className="display-text">{education.courseName}</p>
      <p className="display-date">{education.startDate}</p>
      <p className="display-date">{education.endDate}</p>
      <button className="btn-edit" onClick={() => setIsEditing(true)}>
        Edit
      </button>
    </div>
  );
}
export default function EducationSection({ education, setEducation }) {
  const [isEditing, setIsEditing] = useState(true);

  return (
    <div>
      {isEditing ? (
        <EducationForm
          setIsEditing={setIsEditing}
          education={education}
          setEducation={setEducation}
        />
      ) : (
        <Display education={education} setIsEditing={setIsEditing} />
      )}
    </div>
  );
}
