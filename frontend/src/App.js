import React, { useEffect, useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [avgMarks, setAvgMarks] = useState([]);

  useEffect(() => {
    // Fetch all students from backend
    fetch("http://localhost:5000/students")
      .then(res => res.json())
      .then(data => setStudents(data));

    // Fetch aggregation (average marks)
    fetch("http://localhost:5000/students/avgMarks")
      .then(res => res.json())
      .then(data => setAvgMarks(data));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1> Student Records</h1>
      <ul>
        {students.map(s => (
          <li key={s.rollNo}>
            {s.name} ({s.department}) - Marks: {s.marks}
          </li>
        ))}
      </ul>

      <h2> Average Marks per Department</h2>
      <ul>
        {avgMarks.map(d => (
          <li key={d._id}>
            {d._id}: {d.avgMarks.toFixed(2)}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
