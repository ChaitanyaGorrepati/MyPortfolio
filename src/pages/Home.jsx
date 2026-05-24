import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBriefcase,
  FaJava,
  FaNodeJs,
  FaFolderOpen,
  FaMicrophone,
  FaPaperPlane,
  FaRegUser,
  FaRobot,
} from "react-icons/fa";
import { SiMongodb, SiOpencv, SiReact } from "react-icons/si";

const questions = [
  {
    id: "who",
    label: "Who is Chaitanya?",
    answer:
      "Chaitanya is a full-stack developer and computer science student who likes building clean, useful products with React, Node.js, and modern web tools.",
  },
  {
    id: "experience",
    label: "What experience does he have?",
    answer:
      "He has built portfolio projects, API-driven apps, and computer vision experiments while strengthening core CS fundamentals at IIIT Sri City.",
  },
  {
    id: "languages",
    label: "Which languages does he use?",
    answer:
      "His main stack includes JavaScript, React, Node.js, Express, MongoDB, Java, Python, and OpenCV for ML and vision experiments.",
  },
  {
    id: "hobbies",
    label: "What does he explore?",
    answer:
      "He enjoys exploring machine learning, computer vision, interactive UI ideas, and product concepts that solve practical problems.",
  },
  {
    id: "contact",
    label: "How can I contact him?",
    answer:
      "Head to the Contact page to connect for internships, collaborations, or project ideas.",
  },
];

function Home() {
  const navigate = useNavigate();
  const [activeQuestion, setActiveQuestion] = useState(null);
  const selectedQuestion = questions.find((question) => question.id === activeQuestion);

  const handleHomeMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 12;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 12;
    event.currentTarget.style.setProperty("--eye-x", `${x}px`);
    event.currentTarget.style.setProperty("--eye-y", `${y}px`);
  };

  const projectLogos = [
    { icon: <SiReact />, color: "#61dafb" },
    { icon: <FaNodeJs />, color: "#5fa04e" },
    { icon: <SiMongodb />, color: "#47a248" },
    { icon: <FaJava />, color: "#f89820" },
    { icon: <SiOpencv />, color: "#ff4b4b" },
  ];

  return (
    <main
      className={`home ${activeQuestion ? "home-chat-open" : ""}`}
      onMouseMove={handleHomeMouseMove}
      onMouseLeave={(event) => {
        event.currentTarget.style.setProperty("--eye-x", "0px");
        event.currentTarget.style.setProperty("--eye-y", "0px");
      }}
    >
      <header className="home-hero">
        <h1 className="title">Chaitanya Gorrepati</h1>
        <p className="subtitle">Full Stack Developer</p>
      </header>

      <section className="home-showcase" aria-label="Portfolio sections">
        <div className="home-card-column">
          <button
            className="home-panel home-panel-about"
            onClick={() => navigate("/about")}
            type="button"
          >
            <FaRegUser className="home-panel-icon" />
            <div>
              <h2>About</h2>
              <p>A bit about myself.</p>
            </div>
            <div className="bart-coder" aria-hidden="true">
              <div className="bart-head">
                <span className="bart-hair bart-hair-1" />
                <span className="bart-hair bart-hair-2" />
                <span className="bart-hair bart-hair-3" />
                <span className="bart-hair bart-hair-4" />
                <span className="bart-hair bart-hair-5" />
                <span className="bart-hair bart-hair-6" />
                <span className="bart-ear"><i /></span>
                <span className="bart-eye bart-eye-left"><i /></span>
                <span className="bart-eye bart-eye-right"><i /></span>
                <span className="bart-nose" />
                <span className="bart-mouth" />
                <span className="bart-smile" />
              </div>
              <span className="bart-neck" />
              <span className="bart-collar bart-collar-left" />
              <span className="bart-collar bart-collar-right" />
              <div className="bart-shirt" />
              <div className="bart-laptop" />
            </div>
          </button>

          <button
            className="home-panel home-panel-work"
            onClick={() => navigate("/workexperience")}
            type="button"
          >
            <FaBriefcase className="home-panel-icon" />
            <div>
              <h2>Work Experience</h2>
              <p>My career as a Software Engineer.</p>
            </div>
          </button>
        </div>

        <button className="home-panel home-panel-projects" onClick={() => navigate("/projects")} type="button">
          <div className="home-project-strip" aria-hidden="true">
            {[...projectLogos, ...projectLogos].map((logo, index) => (
              <span key={`${logo.color}-${index}`} style={{ "--logo-color": logo.color }}>
                {logo.icon}
              </span>
            ))}
          </div>
          <FaFolderOpen className="home-panel-icon" />
          <div>
            <h2>Projects</h2>
            <p>Personal projects I have been working on.</p>
          </div>
        </button>

        <button className="home-panel home-panel-contact" onClick={() => navigate("/contact")} type="button">
          <div className="home-chat-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <FaPaperPlane className="home-panel-icon" />
          <div>
            <h2>Contact</h2>
            <p>Email, LinkedIn, and collaboration details.</p>
          </div>
        </button>
      </section>

      <section className="ask-chaitgpt" aria-label="Ask ChaitGPT">
        <div className="ask-heading">
          <FaRobot />
          <h2>Ask ChaitGPT</h2>
        </div>

        <div className="question-row">
          {questions.map((question) => (
            <button
              className={`question-pill ${activeQuestion === question.id ? "active" : ""}`}
              key={question.id}
              onClick={() => setActiveQuestion(question.id)}
              type="button"
            >
              {question.label}
            </button>
          ))}
        </div>

        <div className={`answer-panel ${selectedQuestion ? "has-answer" : ""}`}>
          {selectedQuestion ? (
            <>
            <div className="answer-message answer-question">{selectedQuestion.label}</div>
            <div className="answer-message answer-response">{selectedQuestion.answer}</div>
            </>
          ) : (
            <>
              <p className="chat-placeholder">What would you like to know?</p>
              <FaMicrophone className="chat-mic" />
              <FaPaperPlane className="chat-send" />
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default Home;
