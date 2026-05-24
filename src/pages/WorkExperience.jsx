import PageShell from "./PageShell";

const experiences = [
  {
    role: "Software Engineer",
    company: "Portfolio Projects",
    period: "Current",
    points: [
      "Building full-stack applications with React, Node.js, Express, and MongoDB.",
      "Creating interactive interfaces with strong attention to usability and visual polish.",
      "Exploring machine learning and computer vision through practical product ideas.",
    ],
  },
  {
    role: "Computer Science Student",
    company: "IIIT Sri City",
    period: "B.Tech",
    points: [
      "Strengthening fundamentals in DSA, DBMS, operating systems, and software design.",
      "Developing project workflows around Git, APIs, testing, and maintainable code.",
    ],
  },
];

function WorkExperience() {
  return (
    <PageShell title="Work Experience" role="Software Engineer">
      <section className="about-section">
        <h2>Experience</h2>
        <div className="timeline">
          {experiences.map((item) => (
            <article className="timeline-item" key={`${item.role}-${item.company}`}>
              <div className="timeline-dot" />
              <div>
                <div className="timeline-meta">{item.period}</div>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

export default WorkExperience;
