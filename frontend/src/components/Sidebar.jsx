import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const userData = localStorage.getItem("user");
  const user = userData ? JSON.parse(userData) : null;
  const isAdmin = user?.role === "admin";

  const handleLogout = (e) => {
    e.preventDefault();
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh"
      }}
    >
      <h4 className="mb-4">
        HealthCare
      </h4>
      <ul className="nav flex-column">
        <li className="nav-item mb-3">
          <Link
            className="nav-link text-white"
            to={isAdmin ? "/admin" : "/dashboard"}
          >
            <i className="bi bi-speedometer2"></i>{" "}
            Dashboard
          </Link>
        </li>
        
        {!isAdmin && (
          <li className="nav-item mb-3">
            <Link
              className="nav-link text-white"
              to="/konsultasi"
            >
              <i className="bi bi-chat-dots"></i>{" "}
              Konsultasi
            </Link>
          </li>
        )}

        <li className="nav-item mb-3">
          <a
            className="nav-link text-white"
            href="#"
            onClick={handleLogout}
            style={{ cursor: "pointer" }}
          >
            <i className="bi bi-box-arrow-left"></i>{" "}
            Logout
          </a>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;