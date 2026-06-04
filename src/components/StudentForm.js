import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addStudent, updateStudent, getStudentById } from "../services/StudentService";

function StudentForm() {

  const [student, setStudent] = useState({
    name: "",
    percentage: "",
    section: ""
  });

  const { id } = useParams();      // ✅ get id from URL
  const navigate = useNavigate();  // ✅ navigation

  // Load student data if edit mode
  useEffect(() => {
    if (id) {
      getStudentById(id).then((res) => {
        setStudent(res.data);
      });
    }
  }, [id]);

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (id) {
      updateStudent(id, student).then(() => {
        navigate("/");
      });
    } else {
      addStudent(student).then(() => {
        navigate("/");
      });
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow-lg">
        <div className="card-body">
          <h4 className="text-center mb-4">
            {id ? "Edit Student" : "Add Student"}
          </h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <input
                type="text"
                name="name"
                className="form-control"
                placeholder="Enter Name"
                value={student.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="number"
                name="percentage"
                className="form-control"
                placeholder="Enter Percentage"
                value={student.percentage}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <input
                type="text"
                name="section"
                className="form-control"
                placeholder="Enter Section"
                value={student.section}
                onChange={handleChange}
                required
              />
            </div>

            <button className="btn btn-success w-100">
              {id ? "Update Student" : "Save Student"}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

export default StudentForm;