import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin, FaPaperPlane } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import PageShell from "./PageShell";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Contact from ${name || "Portfolio visitor"}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\n${message}`);
    window.location.href = `mailto:chaitanyagorrepati03@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <PageShell title="Contact" role="Let's build something useful">
      <section className="about-section contact-intro">
        
        <p className="page-copy">
          I am open to collaborations where clean
          engineering meets thoughtful product design.
        </p>
      </section>

      <section className="about-section contact-form-section">
        <div className="contact-form-card">
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>
              <span>Name</span>
              <input
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Jon Snow"
                required
              />
            </label>

            <label>
              <span>Email</span>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="jon.snow@stark.com"
                required
              />
            </label>

            <label>
              <span>Company</span>
              <input
                type="text"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Night's Watch Inc."
              />
            </label>

            <label>
              <span>Message</span>
              <textarea
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Winter is coming..."
                rows={5}
                required
              />
            </label>

            <button className="contact-submit" type="submit">
              <FaPaperPlane />
            </button>
          </form>

          <div className="contact-social-row">
            <a
              className="social-pill"
              href="mailto:chaitanyagorrepati03@gmail.com"
              aria-label="Send email via Gmail"
            >
              <SiGmail />
              <span>Gmail</span>
            </a>
            <a
              className="social-pill"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit GitHub profile"
            >
              <FaGithub />
              <span>GitHub</span>
            </a>
            <a
              className="social-pill"
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Visit LinkedIn profile"
            >
              <FaLinkedin />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

export default Contact;
