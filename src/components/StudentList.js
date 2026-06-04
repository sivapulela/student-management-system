import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/StudentService";
import { useNavigate } from "react-router-dom";

function StudentList() {

  const [students, setStudents] = useState([]);
  const navigate = useNavigate();   // ✅ IMPORTANT

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    getStudents().then((res) => {
      setStudents(res.data.content);   // because pagination
    });
  };

  const handleDelete = (id) => {
    deleteStudent(id).then(() => loadStudents());
  };

  return (
    <div className="container mt-4">
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Percentage</th>
            <th>Section</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (   // ✅ s defined here
            <tr key={s.id}>
              <td>{s.id}</td>
              <td>{s.name}</td>
              <td>{s.percentage}</td>
              <td>{s.section}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm me-2"
                  onClick={() => navigate(`/edit/${s.id}`)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(s.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentList;