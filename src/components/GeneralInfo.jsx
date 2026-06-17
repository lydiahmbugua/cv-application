import { useState } from "react";

function GeneralForm({ generalInfo, setGeneralInfo, setIsEditing }) {
  return (
    <div className="section-card">
      <div className="section-title">General Information</div>

      <div className="fieldset">
        <div className="input-field">
          <label>First Name:</label>
          <input
            type="text"
            className="input"
            value={generalInfo.fname}
            onChange={(e) =>
              setGeneralInfo({ ...generalInfo, fname: e.target.value })
            }
          />
        </div>

        <div className="input-field">
          <label>Last Name:</label>
          <input
            type="text"
            className="input"
            value={generalInfo.lname}
            onChange={(e) =>
              setGeneralInfo({ ...generalInfo, lname: e.target.value })
            }
          />
        </div>
      </div>

      <div className="input-field">
        <label>Email:</label>
        <input
          type="email"
          className="input"
          value={generalInfo.email}
          onChange={(e) =>
            setGeneralInfo({ ...generalInfo, email: e.target.value })
          }
        />
      </div>

      <div className="input-field">
        <label>Phone No:</label>
        <input
          type="number"
          className="input"
          value={generalInfo.phone}
          onChange={(e) =>
            setGeneralInfo({ ...generalInfo, phone: e.target.value })
          }
        />
      </div>

      <button className="btn-submit" onClick={() => setIsEditing(false)}>
        Submit
      </button>
    </div>
  );
}
function Display({ generalInfo, setIsEditing }) {
  const fullname = generalInfo.fname + " " + generalInfo.lname;
  return (
    <div className="section-card">
      <div className="section-title">General Info</div>
      <p className="display-name">{fullname}</p>
      <p className="display-text">{generalInfo.email}</p>
      <p className="display-text">{generalInfo.phone}</p>
      <button className="btn-edit" onClick={() => setIsEditing(true)}>
        Edit
      </button>
    </div>
  );
}
export default function GeneralSection({ generalInfo, setGeneralInfo }) {
  const [isEditing, setIsEditing] = useState(true);

  return (
    <div>
      {isEditing ? (
        <GeneralForm
          generalInfo={generalInfo}
          setGeneralInfo={setGeneralInfo}
          setIsEditing={setIsEditing}
        />
      ) : (
        <Display generalInfo={generalInfo} setIsEditing={setIsEditing} />
      )}
    </div>
  );
}
