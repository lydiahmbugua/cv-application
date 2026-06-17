import { useState } from "react";
import "./App.css";
import EducationSection from "./components/Education";
import GeneralSection from "./components/GeneralInfo";
import WorkSection from "./components/WorkExp";

function App() {
  const [generalInfo, setGeneralInfo] = useState({
    fname: "",
    lname: "",
    email: "",
    phone: "",
  });
  const [education, setEducation] = useState({
    schoolName: "",
    courseName: "",
    startDate: "",
    endDate: "",
  });
  const [work, setWork] = useState({
    orgName: "",
    jobTitle: "",
    startDate: "",
    endDate: "",
    responsibilities: [],
  });
  return (
    <div className="cv-container">
      <GeneralSection
        generalInfo={generalInfo}
        setGeneralInfo={setGeneralInfo}
      />
      <EducationSection education={education} setEducation={setEducation} />
      <WorkSection work={work} setWork={setWork} />
    </div>
  );
}

export default App;
