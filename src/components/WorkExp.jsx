import { useState } from "react";

function WorkForm({ work, setWork, setIsEditing }) {
  const [currentResponsibility, setCurrentResponsibility] = useState("");
  return (
    <div className="section-card">
      <div className="section-title">Work Experience</div>
      <label>Organisation Name:</label>
      <input
        type="text"
        className="input"
        value={work.orgName}
        onChange={(e) => setWork({ ...work, orgName: e.target.value })}
      />
      <label>Job Title:</label>
      <input
        type="text"
        className="input"
        value={work.jobTitle}
        onChange={(e) => setWork({ ...work, jobTitle: e.target.value })}
      />
      <label>Start Date:</label>
      <input
        type="date"
        className="input"
        value={work.startDate}
        onChange={(e) => setWork({ ...work, startDate: e.target.value })}
      />
      <label>End Date:</label>
      <input
        type="date"
        className="input"
        value={work.endDate}
        onChange={(e) => setWork({ ...work, endDate: e.target.value })}
      />
      <label>Main Responsibilities:</label>
      <input
        type="text"
        className="input"
        value={currentResponsibility}
        onChange={(e) => setCurrentResponsibility(e.target.value)}
      />
      <button
        className="btn-submit"
        onClick={() => {
          setWork({
            ...work,
            responsibilities: [...work.responsibilities, currentResponsibility],
          });
          setCurrentResponsibility("");
        }}
      >
        Add
      </button>
      <ul>
        {work.responsibilities.map((item, index) => (
          <li key={index}>
            {item}
            <button
              onClick={() =>
                setWork({
                  ...work,
                  responsibilities: work.responsibilities.filter(
                    (_, i) => i !== index,
                  ),
                })
              }
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="lucide lucide-trash-icon lucide-trash"
              >
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                <path d="M3 6h18" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
            </button>
          </li>
        ))}
      </ul>
      <button className="btn-submit" onClick={() => setIsEditing(false)}>
        Submit
      </button>
    </div>
  );
}

function Display({ work, setIsEditing }) {
  return (
    <div className="section-card">
      <div className="section-title">Work Experience</div>
      <p className="display-text">{work.orgName}</p>
      <p className="display-text">{work.jobTitle}</p>
      <p className="display-date">{work.startDate}</p>
      <p className="display-date">{work.endDate}</p>
      <ul>
        <p>Main Responsibilities</p>
        {work.responsibilities.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <button className="btn-edit" onClick={() => setIsEditing(true)}>
        Edit
      </button>
    </div>
  );
}
export default function WorkSection({ work, setWork }) {
  const [isEditing, setIsEditing] = useState(true);

  return (
    <div>
      {isEditing ? (
        <WorkForm setIsEditing={setIsEditing} work={work} setWork={setWork} />
      ) : (
        <Display work={work} setIsEditing={setIsEditing} />
      )}
    </div>
  );
}
