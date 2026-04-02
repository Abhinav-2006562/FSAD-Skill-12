import React, { useState, useEffect } from "react";
import API from "../api";
import "../styles/Form.css";

const AddStudent = ({ selectedStudent, refresh }) => {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  useEffect(() => {
    if (selectedStudent) {
      setStudent(selectedStudent);
    }
  }, [selectedStudent]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (student.id) {
      await API.put(`/students/${student.id}`, student);
    } else {
      await API.post("/students", student);
    }

    setStudent({ name: "", email: "", course: "" });
    refresh();
  };

  return (
    <div className="form-card">
      <h2>{student.id ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input name="name" value={student.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={student.email} onChange={handleChange} placeholder="Email" required />
        <input name="course" value={student.course} onChange={handleChange} placeholder="Course" required />

        <button type="submit">
          {student.id ? "Update" : "Add"}
        </button>
      </form>
    </div>
  );
};

export default AddStudent;