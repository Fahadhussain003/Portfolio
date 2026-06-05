import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "expertise", label: "Expertise" },
  { id: "testimonials", label: "Testimonials" },
  { id: "projects", label: "Projects" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeSection, setActiveSection] = useState("about");
  const [showTopButton, setShowTopButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopButton(window.scrollY > 550);

      const nextSection = navItems.find((section) => {
        const element = document.getElementById(section.id);
        if (!element) return false;
        const rect = element.getBoundingClientRect();
        return rect.top <= 120 && rect.bottom > 120;
      });

      if (nextSection) {
        setActiveSection(nextSection.id);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const themeClasses = darkMode
    ? "min-h-screen bg-[#0D1117] text-[#E6EDF3]"
    : "min-h-screen bg-[#F6F8FA] text-[#24292F]";

  const cardBase = `rounded-3xl border p-8 shadow-sm transition duration-200 hover:border-[#58A6FF] ${
    darkMode
      ? "bg-[#161B22] border-[#30363D]"
      : "bg-white border-[#D0D7DE]"
  }`;

  const hover3d = {
    whileHover: { rotateX: -6, rotateY: 6, scale: 1.02 },
    transition: { type: "spring", stiffness: 210, damping: 18 },
  };

  const tagStyles = {
    ERP: "bg-[#FEF3C7] text-[#854D0E] border-[#FCD34D]",
    SQL: "bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]",
    "Manual Testing": "bg-[#D1FAE5] text-[#065F46] border-[#34D399]",
    Regression: "bg-[#F5D0FE] text-[#7E22CE] border-[#D8B4FE]",
    Java: "bg-[#FEF3C7] text-[#92400E] border-[#FBBF24]",
    Selenium: "bg-[#BFDBFE] text-[#1E40AF] border-[#93C5FD]",
    Automation: "bg-[#D1FAE5] text-[#047857] border-[#34D399]",
    GitHub: "bg-[#E5E7EB] text-[#111827] border-[#D1D5DB]",
    "Data Validation": "bg-[#E0F2FE] text-[#0369A1] border-[#7DD3FC]",
    "Stored Procedures": "bg-[#EDE9FE] text-[#5B21B6] border-[#C4B5FD]",
    "Query Analysis": "bg-[#FEE2E2] text-[#991B1B] border-[#FCA5A5]",
    "User Acceptance": "bg-[#FEF3C7] text-[#92400E] border-[#FCD34D]",
    "Bug Reporting": "bg-[#E0E7FF] text-[#1E3A8A] border-[#C7D2FE]",
  };

  const featuredProjects = [
    {
      title: "ERP Testing & Validation",
      description:
        "Performed end-to-end testing of ERP modules including inventory, purchasing, sales, finance, and business workflows.",
      tags: ["ERP", "SQL", "Manual Testing", "Regression"],
      highlights: [
        "Validated transaction flows across ERP inventory, order-to-cash, and finance modules.",
        "Authored SQL checks for data integrity, reconciliation, and stored procedure behavior.",
        "Built manual and regression test suites for UAT and release readiness.",
      ],
      actions: [
        {
          label: "Open GitHub repo",
          href: "https://github.com/Fahadhussain003",
          external: true,
          tooltip: "Open the related GitHub repository",
        },
        {
          label: "Discuss this work",
          href: "#contact",
          tooltip: "Contact me to review the ERP testing workflow",
        },
      ],
    },
    {
      title: "SQL Data Validation",
      description:
        "Built SQL-based validation checks and reporting tests to ensure data accuracy, stored procedures, and query reliability.",
      tags: ["SQL", "Data Validation", "Stored Procedures", "Query Analysis"],
      highlights: [
        "Verified database state through targeted SQL queries and result consistency checks.",
        "Tested stored procedures for edge cases, transactional rollback, and reporting outputs.",
        "Mapped business rules into query-level validation and data reconciliation tasks.",
      ],
      actions: [
        {
          label: "Review SQL workflow",
          href: "#contact",
          tooltip: "Ask about the SQL validation process",
        },
      ],
    },
    {
      title: "Manual Testing & ERP Workflows",
      description:
        "Designed manual test suites and acceptance scenarios for ERP rollouts, prioritizing defect discovery and stable release cycles.",
      tags: ["Manual Testing", "ERP", "User Acceptance", "Bug Reporting"],
      highlights: [
        "Created detailed test cases for core ERP workflows and user acceptance criteria.",
        "Reported issues with clear reproduction steps, severity, and business impact.",
        "Coordinated validation cycles with developers and stakeholders on critical releases.",
      ],
      actions: [
        {
          label: "See test strategy",
          href: "#contact",
          tooltip: "Ask for the manual QA strategy behind this work",
        },
      ],
    },
  ];

  const handleContactSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") || "Guest";
    const email = formData.get("email") || "";
    const message = formData.get("message") || "";

    const mailto = `mailto:fahad.hussain5653@gmail.com?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;

    window.location.href = mailto;
  };

  return (
    <div className={themeClasses}>
      <nav
        className={`sticky top-0 z-50 border-b backdrop-blur ${
          darkMode
            ? "bg-[#0D1117]/95 border-[#30363D]"
            : "bg-white/95 border-[#D0D7DE]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-bold text-xl">Fahad</h1>
              <p className="text-sm text-[#8B949E]">QA Automation Engineer</p>
            </div>

            <button
              onClick={() => setDarkMode(!darkMode)}
              data-tooltip="Click to switch theme"
              data-tooltip-position="bottom"
              className={`px-4 py-2 rounded-full border transition ${
                darkMode
                  ? "bg-[#161B22] border-[#30363D]"
                  : "bg-white border-[#D0D7DE]"
              } md:hidden`}
            >
              {darkMode ? "☀" : "🌙"}
            </button>
          </div>

          <div className="hidden md:flex items-center gap-6 font-medium">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`transition ${
                  activeSection === item.id
                    ? "text-[#58A6FF]"
                    : darkMode
                    ? "text-[#E6EDF3]/80 hover:text-[#58A6FF]"
                    : "text-[#24292F]/80 hover:text-[#58A6FF]"
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              data-tooltip="Click to switch theme"
              data-tooltip-position="bottom"
              className={`px-4 py-2 rounded-full border transition ${
                darkMode
                  ? "bg-[#161B22] border-[#30363D] text-[#E6EDF3]"
                  : "bg-white border-[#D0D7DE] text-[#24292F]"
              }`}
            >
              {darkMode ? "☀" : "🌙"}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6">
        <section className="py-24" id="hero">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] items-center"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0969DA] px-4 py-2 text-sm font-semibold text-white">
                QA Automation & ERP Testing
              </span>
              <h1 className="mt-8 text-5xl font-black tracking-tight lg:text-6xl">
                Build reliable software with quality-first testing.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#8B949E]">
                Results-driven QA engineer specializing in Selenium automation, ERP validation, SQL checks, and Agile team collaboration.
                I help engineering teams ship stable applications with confidence.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#contact"
                  data-tooltip="Click to open the contact form"
                  className="inline-flex items-center justify-center rounded-full bg-[#0969DA] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0F6DDE]"
                >
                  Work Together
                </a>
                <a
                  href="#github"
                  data-tooltip="Click to open my GitHub profile"
                  className="inline-flex items-center justify-center rounded-full border px-7 py-3 text-sm font-semibold transition hover:border-[#58A6FF] hover:text-[#58A6FF]"
                >
                  View GitHub
                </a>
              </div>
            </div>

            <motion.div
              className={cardBase}
              style={{ perspective: 1500 }}
              whileHover={hover3d.whileHover}
              transition={hover3d.transition}
            >
              <h2 className="text-2xl font-bold text-[#58A6FF]">Professional Snapshot</h2>
              <div className="mt-8 space-y-6">
                {[
                  { label: "Position", value: "QA Automation & Manual Testing Engineer" },
                  { label: "Company", value: "Visionary Computer Solution (VCS)" },
                  { label: "Experience", value: "July 2025 – Present" },
                ].map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="text-sm text-[#8B949E]">{item.label}</p>
                    <p className="text-lg font-semibold">{item.value}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section className="py-20" id="about">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">About Me</h2>
            </div>

            <div className={cardBase}>
              <p className="text-lg leading-8 text-[#8B949E]">
                I am a software quality assurance engineer with hands-on experience in automation and manual testing for enterprise applications.
                My background includes Selenium WebDriver with Java, SQL validation, ERP workflow testing, bug tracking, and Agile delivery.
              </p>
              <p className="mt-6 text-lg leading-8 text-[#8B949E]">
                I focus on creating resilient test suites and quality processes that reduce release risk, accelerate delivery, and help teams ship confident software.
              </p>
            </div>
          </motion.div>
        </section>

        <section className="py-20" id="skills">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Technical Skills</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-4">
              {[
                {
                  title: "Automation",
                  items: ["Selenium WebDriver", "Java", "Test Automation", "Regression Testing"],
                },
                {
                  title: "Manual Testing",
                  items: ["Functional Testing", "Smoke Testing", "Regression Testing", "UAT Testing"],
                },
                {
                  title: "Database",
                  items: ["SQL Server", "Data Validation", "Stored Procedures", "Query Analysis"],
                },
                {
                  title: "Tools",
                  items: ["GitHub", "Git", "Jira", "ERP Systems"],
                },
              ].map((skill) => (
                <motion.div
                  key={skill.title}
                  className={cardBase}
                  style={{ perspective: 1500 }}
                  whileHover={hover3d.whileHover}
                  transition={hover3d.transition}
                >
                  <h3 className="mb-4 text-xl font-semibold">{skill.title}</h3>
                  <ul className="space-y-2 text-[#8B949E]">
                    {skill.items.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-20" id="experience">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Professional Experience</h2>
            </div>

            <motion.div
              className={cardBase}
              style={{ perspective: 1500 }}
              whileHover={hover3d.whileHover}
              transition={hover3d.transition}
            >
              <div className="mb-6 flex flex-col gap-4 md:flex-row md:justify-between">
                <div>
                  <h3 className="text-2xl font-bold">QA Automation & Manual Testing Engineer</h3>
                  <p className="mt-2 text-[#58A6FF]">Visionary Computer Solution (VCS)</p>
                </div>
                <p className="font-semibold">July 2025 – Present</p>
              </div>

              <ul className="space-y-4 text-[#8B949E]">
                <li>• Developed and maintained Selenium WebDriver automation scripts using Java.</li>
                <li>• Executed manual and automation test cases for ERP applications.</li>
                <li>• Performed SQL database validation and data integrity testing.</li>
                <li>• Logged and tracked defects using Jira.</li>
                <li>• Collaborated with developers and business analysts in Agile environments.</li>
              </ul>
            </motion.div>
          </motion.div>
        </section>

        <section className="py-20" id="expertise">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Areas of Expertise</h2>
            </div>

            <div className="grid gap-6 xl:grid-cols-4">
              {[
                {
                  title: "Prompt Engineering",
                  description: "Crafting precise prompts for AI-driven test scenario generation and automation workflows.",
                },
                {
                  title: "Automation Strategy",
                  description: "Designing stable Selenium and Java test frameworks for long-term quality assurance.",
                },
                {
                  title: "ERP Validation",
                  description: "Testing end-to-end business processes across inventory, finance, and supply chain systems.",
                },
                {
                  title: "Quality Engineering",
                  description: "Applying test design, data validation, and risk-based testing to reduce production defects.",
                },
              ].map((item) => (
                <motion.div
                  key={item.title}
                  className={cardBase}
                  style={{ perspective: 1500 }}
                  whileHover={hover3d.whileHover}
                  transition={hover3d.transition}
                >
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-[#8B949E] leading-7">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-20" id="testimonials">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Testimonials</h2>
            </div>

            <div className="grid gap-6 xl:grid-cols-3">
              {[
                {
                  quote:
                    "Fahad consistently delivered reliable automation assets that reduced regression effort and improved release confidence.",
                  author: "Fahad Raza",
                  role: "QA Lead, VCS",
                },
                {
                  quote:
                    "His ability to translate complex ERP workflows into stable test cases made our testing cycles much more efficient.",
                  author: "Khuram shahzad",
                  role: "Project Manager",
                },
                {
                  quote:
                    "A smart, detail-focused engineer who helped the team catch critical defects early in the development process.",
                  author: "Bilal Hameed",
                  role: "Software Engineer",
                },
              ].map((item) => (
                <motion.div
                  key={item.author}
                  className={cardBase}
                  style={{ perspective: 1500 }}
                  whileHover={hover3d.whileHover}
                  transition={hover3d.transition}
                >
                  <p className="text-lg leading-8 text-[#8B949E]">“{item.quote}”</p>
                  <p className="mt-6 font-semibold">{item.author}</p>
                  <p className="text-sm text-[#8B949E]">{item.role}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-20" id="projects">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Featured Projects</h2>
            </div>

            <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
              {featuredProjects.map((project) => (
                <motion.div
                  key={project.title}
                  className={`${cardBase} group hover:border-[#58A6FF] hover:shadow-xl`}
                  style={{ perspective: 1500 }}
                  whileHover={hover3d.whileHover}
                  transition={hover3d.transition}
                >
                  <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                  <p className="mb-6 text-[#8B949E]">{project.description}</p>

                  <div className="mb-6 flex flex-wrap gap-3">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`rounded-full border px-3 py-2 text-sm transition duration-200 ${
                          darkMode
                            ? "bg-[#0D1117] border-[#30363D] text-[#E6EDF3]"
                            : "bg-white border-[#D0D7DE] text-[#24292F]"
                        } hover:border-[#58A6FF] hover:bg-[#0F6DDE] hover:text-white hover:-translate-y-0.5 hover:scale-105`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <ul className="mb-6 space-y-3 text-sm text-[#8B949E]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex items-start gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full bg-[#58A6FF]" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-3">
                    {project.actions.map((action) => (
                      <a
                        key={action.label}
                        href={action.href}
                        target={action.external ? "_blank" : undefined}
                        rel={action.external ? "noreferrer" : undefined}
                        data-tooltip={action.tooltip}
                        className="inline-flex items-center justify-center rounded-full bg-[#0969DA] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0F6DDE]"
                      >
                        {action.label}
                      </a>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section className="py-20" id="github">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">GitHub</h2>
            </div>

            <div className={cardBase}>
              <h3 className="text-2xl font-bold mb-4">Source Code & Automation Projects</h3>
              <p className="mb-6 text-[#8B949E]">
                Explore automation frameworks, testing utilities, and QA projects with active repositories that power quality assurance workflows.
              </p>

              <div className="grid gap-4 md:grid-cols-2 mb-8">
                {[
                  {
                    title: "Automation Framework",
                    description: "Selenium Java framework for regression and smoke testing.",
                  },
                  {
                    title: "ERP Test Suites",
                    description: "Manual and automated test cases validating business process flows.",
                  },
                ].map((repo) => (
                  <motion.div
                    key={repo.title}
                    className={`rounded-3xl border p-6 ${
                      darkMode
                        ? "bg-[#0D1117] border-[#30363D]"
                        : "bg-white border-[#D0D7DE]"
                    }`}
                    style={{ perspective: 1500 }}
                    whileHover={hover3d.whileHover}
                    transition={hover3d.transition}
                  >
                    <h4 className="text-xl font-semibold mb-2">{repo.title}</h4>
                    <p className="text-[#8B949E]">{repo.description}</p>
                  </motion.div>
                ))}
              </div>

              <a
                href="https://github.com/Fahadhussain003"
                target="_blank"
                rel="noreferrer"
                data-tooltip="Open my GitHub profile"
                className="inline-flex items-center justify-center rounded-full bg-[#0969DA] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0F6DDE]"
              >
                View GitHub Profile
              </a>
            </div>
          </motion.div>
        </section>

        <section className="py-20" id="resume">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Resume</h2>
            </div>

            <motion.div
              className={cardBase}
              style={{ perspective: 1500 }}
              whileHover={hover3d.whileHover}
              transition={hover3d.transition}
            >
              <p className="mb-8 text-[#8B949E]">
                Download my latest resume to review experience, projects, and technical capabilities.
              </p>
              <a
                href="/Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                data-tooltip="Download my latest resume"
                className="inline-flex items-center justify-center rounded-full bg-[#0969DA] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#0F6DDE]"
              >
                Download Resume
              </a>
            </motion.div>
          </motion.div>
        </section>

        <section className="py-20" id="contact">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div className="mb-10 flex items-center gap-4 text-[#58A6FF]">
              <span className="h-1 w-16 rounded-full bg-[#58A6FF]" />
              <h2 className="text-3xl font-bold">Let's Work Together</h2>
            </div>

            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div
                className={cardBase}
                style={{ perspective: 1500 }}
                whileHover={hover3d.whileHover}
                transition={hover3d.transition}
              >
                <h3 className="text-2xl font-bold mb-4">Contact Information</h3>
                <div className="space-y-4 text-[#8B949E]">
                  <p>
                    <strong>Email:</strong><br />
                    fahad.hussain5653@gmail.com
                  </p>
                  <p>
                    <strong>Location:</strong><br />
                    Pakistan
                  </p>
                  <p>
                    <strong>GitHub:</strong><br />
                    github.com/Fahadhussain003
                  </p>
                </div>
              </motion.div>

              <motion.form
                className={`${cardBase} space-y-4`}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25 }}
                onSubmit={handleContactSubmit}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  className={`w-full rounded-3xl border px-5 py-4 text-sm outline-none transition ${
                    darkMode
                      ? "bg-[#0D1117] border-[#30363D] text-[#E6EDF3]"
                      : "bg-white border-[#D0D7DE] text-[#24292F]"
                  }`}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  className={`w-full rounded-3xl border px-5 py-4 text-sm outline-none transition ${
                    darkMode
                      ? "bg-[#0D1117] border-[#30363D] text-[#E6EDF3]"
                      : "bg-white border-[#D0D7DE] text-[#24292F]"
                  }`}
                />
                <textarea
                  rows="5"
                  name="message"
                  placeholder="Your Message"
                  className={`w-full rounded-3xl border px-5 py-4 text-sm outline-none transition ${
                    darkMode
                      ? "bg-[#0D1117] border-[#30363D] text-[#E6EDF3]"
                      : "bg-white border-[#D0D7DE] text-[#24292F]"
                  }`}
                />
                <button
                  type="submit"
                  data-tooltip="Click to send your message"
                  className="inline-flex w-full justify-center rounded-full bg-[#0969DA] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#0F6DDE]"
                >
                  Send Message
                </button>
              </motion.form>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className={`border-t py-4 ${darkMode ? "border-[#30363D]" : "border-[#D0D7DE]"}`}>
        <div className="max-w-7xl mx-auto px-6 grid gap-6 md:grid-cols-2 items-center">
          <div>
            <p className="text-lg font-semibold">Fahad</p>
            <p className="mt-2 text-[#8B949E]">QA Automation Engineer focused on quality-led enterprise delivery.</p>
          </div>
          <div className="flex flex-wrap gap-4 justify-start md:justify-end text-sm text-[#8B949E]">
            <a href="#about" className="hover:text-[#58A6FF]">About</a>
            <a href="#projects" className="hover:text-[#58A6FF]">Projects</a>
            <a href="#contact" className="hover:text-[#58A6FF]">Contact</a>
            <a href="https://github.com/Fahadhussain003" target="_blank" rel="noreferrer" className="hover:text-[#58A6FF]">GitHub</a>
          </div>
        </div>
        <p className="mt-4 text-center text-[#8B949E]">© 2026 Fahad | All rights reserved.</p>
        {showTopButton && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          data-tooltip="Back to top"
          data-tooltip-position="right"
          className="fixed bottom-8 z-50 h-12 w-[40px] rounded-[8px] bg-[#0F172A] text-2xl text-white shadow-2xl transition hover:bg-[#0F6DDE] flex items-center justify-center"
          style={{ right: "6px" }}
          aria-label="Back to top"
        >
          +
        </button>
      )}
      </footer>

      
    </div>
  );
}

export default App;