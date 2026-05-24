import { useLocation, useNavigate } from "react-router-dom";
import { FaBriefcase, FaEnvelope, FaFolder, FaHome, FaUser } from "react-icons/fa";

function SideNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const links = [
    { icon: <FaHome />, path: "/", label: "Home" },
    { icon: <FaUser />, path: "/about", label: "About" },
    { icon: <FaFolder />, path: "/projects", label: "Projects" },
    { icon: <FaBriefcase />, path: "/workexperience", label: "Work Experience" },
    { icon: <FaEnvelope />, path: "/contact", label: "Contact" },
  ];

  return (
    <nav className="side-nav" aria-label="Page navigation">
      {links.map(({ icon, path, label }) => (
        <button
          key={path}
          className={`side-nav-btn ${location.pathname === path ? "active" : ""}`}
          onClick={() => navigate(path)}
          title={label}
          type="button"
        >
          {icon}
          <span className="nav-tooltip">{label}</span>
        </button>
      ))}
    </nav>
  );
}

export default SideNav;
