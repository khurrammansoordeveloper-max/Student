import React from "react";

function Student({ name, email, rollNo, photo }) {
  return (
    <div className="student-card">
      <img src={photo} alt={name} className="student-photo" />
      <h3>Student Information</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Email:</strong> {email}</p>
      <p><strong>Roll No:</strong> {rollNo}</p>
    </div>
  );
}

export default Student;
