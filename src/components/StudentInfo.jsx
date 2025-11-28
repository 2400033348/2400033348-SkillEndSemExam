import React, { useState, useEffect } from "react";
import "./StudentInfo.css";

const StudentInfo = ({ student }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className={`student-container ${isMobile ? "vertical" : "horizontal"}`}>
      <div className="student-item">
        <strong>Name:</strong> {student.name}
      </div>
      <div className="student-item">
        <strong>Age:</strong> {student.age}
      </div>
      <div className="student-item">
        <strong>City:</strong> {student.city}
      </div>
      <div className="student-item">
        <strong>Roll No:</strong> {student.rollNo}
      </div>
    </div>
  );
};

export default StudentInfo;
