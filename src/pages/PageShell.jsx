import SideNav from "../components/SideNav";
import "./About.css";

function PageShell({
  children,
  className = "",
  role = "Software Engineer",
  title = "Chaitanya Gorrepati",
}) {
  return (
    <div className="about-container">
      <SideNav />

      <main className={`about-main ${className}`}>
        <div className="about-header">
          <h1>{title}</h1>
          <p className="about-role">{role}</p>
        </div>

        {children}
      </main>
    </div>
  );
}

export default PageShell;
