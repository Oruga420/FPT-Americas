import DownloadPDFButton from "../components/DownloadPDFButton";
import WebGLEffect from "../components/WebGLEffect";

const summary = `AI Solutions Architect with deep expertise in Agentic AI, Python, and Cloud Architecture (GCP, AWS). I specialize in designing and deploying centralized applications where autonomous agents interact seamlessly with products and users. With a portfolio of 120+ production GenAI apps and 90+ chatbots, I have successfully driven AI adoption from 47% to 97% in enterprise environments. I combine technical rigor in model orchestration and RAG with a strong background in automation, saving organizations over $1 million and 20,000+ man-hours annually.`;

const expertise = [
  "Agentic AI",
  "Multi-Agent Systems",
  "RAG",
  "OpenAI API",
  "Anthropic",
  "Gemini",
  "Python",
  "Next.js",
  "Google Cloud Platform (GCP)",
  "AWS",
  "Vercel",
  "Model Orchestration",
  "Cloud Architecture",
  "NLP",
  "Salesforce (Agentforce)",
  "Zapier",
  "CI/CD",
  "Automation",
];

const experiences = [
  {
    role: "AI Solutions Architect",
    company: "Assent",
    location: "Remote, Canada",
    dates: "Feb 2024 - Present",
    bullets: [
      "Agentic AI Implementation: Designed and deployed autonomous agentic workflows and custom MCP servers that allow LLMs to interact safely with internal data and tools.",
      "Impact at Scale: Successfully automated complex operational tasks, resulting in 20,000+ man-hours saved and over $1 Million USD in savings within a single year.",
      "Adoption Strategy: Increased internal AI tool proficiency and adoption from 47% to 97% by building intuitive, high-value tools that integrate into daily workflows.",
      "Architecture: Built a secure GenAI stack utilizing Live RAG connections and cloud infrastructure (GCP/AWS) to ensure scalability and compliance in a regulated environment.",
    ],
  },
  {
    role: "AI Solutions Architect",
    company: "Sesh | Ai Solutions",
    location: "Toronto, Canada",
    dates: "Nov 2021 - Present",
    bullets: [
      "Production Deployment: Architected and shipped over 120 GenAI applications and 90+ chatbots for 30+ clients, solving real-world business problems.",
      "System Design: Created multi-agent systems that coordinate across diverse APIs and platforms to execute autonomous business logic.",
      "Full Stack AI: Leveraged Next.js and Vercel to build AI-native interfaces and landing pages integrated with backend automation.",
      "Community Leadership: Lead a community of 100+ members, conducting webinars and tutorials (Latinas in Tech, Somos Latinos) to democratize access to AI technology.",
    ],
  },
  {
    role: "Salesforce Consultant (Agentforce)",
    company: "Online Business Systems",
    location: "Toronto, Canada",
    dates: "Jun 2024 - Nov 2024",
    bullets: [
      "Agent Force: Led the configuration and deployment of Salesforce Agentforce (AI Agents), defining prompts, actions, and data access policies.",
      "Integration: Orchestrated copilot experiences that seamlessly connected marketing and sales data for autonomous engagement scoring.",
    ],
  },
  {
    role: "Salesforce Manager",
    company: "Globalization Partners",
    location: "Ontario, Canada",
    dates: "Nov 2018 - Nov 2023",
    bullets: [
      "Early AI Adoption: Developed \"GIA\", an internal chatbot, and implemented GenAI-powered Jira automation flows long before widespread market adoption.",
      "Platform Management: Managed a Salesforce environment for 1,000+ users, ensuring data integrity and scalable architecture for global operations.",
    ],
  },
];

const education = [
  {
    title: "Ingenieria en Sistemas",
    school: "Universidad Marista de MAcrida",
    dates: "2004 - 2007",
  },
];

const certifications = [
  "Salesforce Certified AI Associate",
  "Salesforce Certified Administrator (SCA)",
];

const contacts = [
  { label: "Phone", value: "+1 437 243 3693", href: "tel:+14372433693" },
  { label: "Email", value: "alex@seshwithfriends.org", href: "mailto:alex@seshwithfriends.org" },
  { label: "LinkedIn", value: "linkedin.com/in/amorac", href: "https://www.linkedin.com/in/amorac/" },
  { label: "Website", value: "eloruga.com", href: "http://www.eloruga.com" },
  { label: "GitHub", value: "github.com/Oruga420", href: "https://github.com/Oruga420" },
];

export default function Page() {
  return (
    <>
      <WebGLEffect />
      <main>
        <div className="download-row">
          <DownloadPDFButton />
        </div>

        <section className="resume-card" id="resume-page">
          <div className="resume-grid">
            <header className="header">
              <div className="name-row">
                <h1>Alejandro De La Mora</h1>
                <span className="role-tag">AI Solutions Architect</span>
              </div>
              <div className="summary">{summary}</div>
            </header>

            <aside className="contact-card">
              {contacts.map((item) => (
                <div key={item.label}>
                  <strong>{item.label}:</strong>{" "}
                  <a href={item.href} target="_blank" rel="noreferrer">
                    {item.value}
                  </a>
                </div>
              ))}
            </aside>
          </div>

          <div className="section">
            <h2>Areas of Expertise</h2>
            <div className="pill-list">
              {expertise.map((item) => (
                <span className="pill" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="section">
            <h2>Work Experience</h2>
            {experiences.map((exp) => (
              <div className="experience-card" key={`${exp.company}-${exp.role}`}>
                <div>
                  <div className="experience-title">
                    {exp.role} | {exp.company}
                  </div>
                  <div className="bullets">
                    <ul>
                      {exp.bullets.map((point, idx) => (
                        <li key={idx}>{point}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="experience-meta">
                  <div>{exp.dates}</div>
                  <div>{exp.location}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="section">
            <h2>Education &amp; Certifications</h2>
            <div className="education-grid">
              {education.map((edu) => (
                <div className="edu-card" key={edu.title}>
                  <div style={{ fontWeight: 700, color: "var(--blue-900)" }}>{edu.title}</div>
                  <div>{edu.school}</div>
                  <div style={{ fontWeight: 600, marginTop: 4 }}>{edu.dates}</div>
                </div>
              ))}
              <div className="edu-card">
                <div style={{ fontWeight: 700, color: "var(--blue-900)" }}>Certifications</div>
                <ul style={{ paddingLeft: 18, margin: "6px 0 0" }}>
                  {certifications.map((cert) => (
                    <li key={cert}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
