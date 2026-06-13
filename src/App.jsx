import { useState, useEffect } from "react";
import "./App.css";
import studentsData from "./students.json";

function App() {
  const [students, setStudents] = useState(studentsData);
  const [showPopup, setShowPopup] = useState(false);
  const [name, setName] = useState("");
  const [studentClass, setStudentClass] = useState("");
  const [search, setSearch] = useState("");
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    let timer;

    if (showPopup) {
      setTimeLeft(30);

      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            alert("⏰ Time Up!");
            setShowPopup(false);
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [showPopup]);

  const addStudent = () => {
    if (!name || !studentClass) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      class: studentClass,
    };

    setStudents([...students, newStudent]);
    setName("");
    setStudentClass("");
    setShowPopup(false);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.class.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <div className="header">
        <h1>Student List</h1>

        <button
          className="add-btn"
          onClick={() => setShowPopup(true)}
        >
          + Add Student
        </button>
      </div>

      <input
        type="text"
        placeholder="Search Student..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="student-list">
        {filteredStudents.length === 0 ? (
          <p className="empty">No Students Found</p>
        ) : (
          filteredStudents.map((student) => (
            <div key={student.id} className="student-card">
              <h3>{student.name}</h3>
              <p>Class: {student.class}</p>
            </div>
          ))
        )}
      </div>

      {showPopup && (
        <div className="overlay">
          <div className="popup">
            <h2>Add Student</h2>

            <div className="timer">
              Time Left: {timeLeft}s
            </div>

            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <input
              type="text"
              placeholder="Class"
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
            />

            <div className="popup-buttons">
              <button className="save-btn" onClick={addStudent}>
                Save
              </button>

              <button
                className="close-btn"
                onClick={() => setShowPopup(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;