import React, { useState } from "react";
import AddStudent from "./components/AddStudent";
import StudentList from "./components/StudentList";
import "./styles/App.css";

const App = () => {

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <div className="app-container">
      <h1> Student Management System</h1>

      <AddStudent
        selectedStudent={selectedStudent}
        refresh={triggerRefresh}
      />

      <StudentList
        onEdit={setSelectedStudent}
        refresh={refresh}
      />
    </div>
  );
};

export default App;