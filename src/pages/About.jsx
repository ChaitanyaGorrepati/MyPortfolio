import { useEffect, useRef, useState } from "react";
import SideNav from "../components/SideNav";
import "./About.css";

import { FaGitAlt, FaJava, FaNodeJs, FaPython, FaReact } from "react-icons/fa";
import {
  SiCanva,
  SiExpress,
  SiFigma,
  SiJavascript,
  SiMongodb,
  SiPostman,
} from "react-icons/si";

function Highlight({ children, color = "teal", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.5 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={`highlight highlight-${color} ${visible ? "highlight-visible" : ""}`}
      style={{ "--delay": `${delay}ms` }}
    >
      {children}
    </span>
  );
}

function About() {
  const [displayedText, setDisplayedText] = useState("");
  const fullText =
    "I am a passionate developer focused on building solutions that create real-world impact. I enjoy developing applications that attract users and solve meaningful problems. Currently pursuing B.Tech in Computer Science at IIIT Sri City, I have a strong foundation in problem-solving and software development.";
  const indexRef = useRef(0);

  useEffect(() => {
    indexRef.current = 0;
    const interval = setInterval(() => {
      if (indexRef.current < fullText.length) {
        setDisplayedText(fullText.slice(0, indexRef.current + 1));
        indexRef.current++;
      } else {
        clearInterval(interval);
      }
    }, 18);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-container">
      <SideNav />

      <main className="about-main">
        <div className="about-header">
          <h1>Chaitanya Gorrepati</h1>
          <p className="about-role">Software Engineer</p>
        </div>

        <section className="about-section">
          <h2>About Me</h2>
          <p className="typewriter-text">{displayedText}</p>
        </section>

        <section className="about-section">
          <h2>What Drives Me</h2>
          <p className="highlight-para">
            I build{" "}
            <Highlight color="teal" delay={200}>
              full-stack applications
            </Highlight>{" "}
            that solve real problems. My journey started with curiosity about how
            things work on the web and turned into a passion for{" "}
            <Highlight color="orange" delay={500}>
              shipping products people love
            </Highlight>
            . At IIIT Sri City, I have sharpened my instincts for{" "}
            <Highlight color="teal" delay={800}>
              clean architecture
            </Highlight>{" "}
            and scalable systems.
          </p>
          <p className="highlight-para" style={{ marginTop: "16px" }}>
            When I am not coding, I am exploring{" "}
            <Highlight color="purple" delay={300}>
              machine learning
            </Highlight>{" "}
            and pushing the limits of what I can build, from{" "}
            <Highlight color="orange" delay={600}>
              computer vision
            </Highlight>{" "}
            projects to interactive UIs.
          </p>
        </section>

        <section className="about-section">
          <h2>Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>Development</h3>
              <div className="skill-item">
                <SiJavascript style={{ color: "#F7DF1E" }} /> JavaScript
              </div>
              <div className="skill-item">
                <FaReact style={{ color: "#61DAFB" }} /> React
              </div>
              <div className="skill-item">
                <FaNodeJs style={{ color: "#339933" }} /> Node.js
              </div>
              <div className="skill-item">
                <SiExpress style={{ color: "#ffffff" }} /> Express
              </div>
              <div className="skill-item">
                <SiMongodb style={{ color: "#47A248" }} /> MongoDB
              </div>
            </div>

            <div className="skill-card">
              <h3>Programming & Core</h3>
              <div className="skill-item">
                <FaJava style={{ color: "#ED8B00" }} /> Java (OOP)
              </div>
              <div className="skill-item">
                <FaPython style={{ color: "#3776AB" }} /> Python
              </div>
              <div className="skill-item" style={{ paddingLeft: "28px" }}>
                DSA
              </div>
              <div className="skill-item" style={{ paddingLeft: "28px" }}>
                DBMS
              </div>
              <div className="skill-item" style={{ paddingLeft: "28px" }}>
                OS
              </div>
            </div>

            <div className="skill-card">
              <h3>Data & AI</h3>
              <div className="skill-item" style={{ paddingLeft: "28px" }}>
                Machine Learning
              </div>
              <div className="skill-item" style={{ paddingLeft: "28px" }}>
                Deep Learning
              </div>
              <div className="skill-item" style={{ paddingLeft: "28px" }}>
                OpenCV
              </div>
            </div>

            <div className="skill-card">
              <h3>Tools & Design</h3>
              <div className="skill-item">
                <FaGitAlt style={{ color: "#F05032" }} /> Git & GitHub
              </div>
              <div className="skill-item">
                <SiPostman style={{ color: "#FF6C37" }} /> Postman
              </div>
              <div className="skill-item">
                <SiFigma style={{ color: "#F24E1E" }} /> Figma
              </div>
              <div className="skill-item">
                <SiCanva style={{ color: "#00C4CC" }} /> Canva
              </div>
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>Currently Exploring</h2>
          <p style={{ color: "#ccc", lineHeight: 1.7 }}>
            Improving full-stack development skills and exploring advanced system design,
            scalable applications, and modern UI/UX practices.
          </p>
        </section>
      </main>
    </div>
  );
}

export default About;
