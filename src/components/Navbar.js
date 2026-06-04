import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          🎓 Student Management
        </Link>
        <div>
          <Link className="btn btn-success" to="/add">
            + Add Student
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;