import { useEffect, useState } from "react";
import {
  Award,
  ExternalLink,
} from "lucide-react";
import "./CertificationsPage.css";

import typewritingImage from "../assets/certifications/typewriting-english.jpeg";
import wordpressImage from "../assets/certifications/wordpress-coursera.jpeg";
import uiuxImage from "../assets/certifications/ui-ux-design.jpeg";
import jeevisoftImage from "../assets/certifications/intern.jpeg";
import deloitteImage from "../assets/certifications/deloitte-data-analytics.jpg";
import webinarImage from "../assets/certifications/ui-ux-webinar.jpg";
import fullStackImage from "../assets/certifications/full-stack-python.jpg";
import pythonInternshipImage from "../assets/certifications/python-internship.jpg";
import n8nImage from "../assets/certifications/n8n-first-workflows.jpg";
import googleAiImage from "../assets/certifications/google-generative-ai.jpg";
import mysqlImage from "../assets/certifications/guvi-mysql.png";
import bootstrapImage from "../assets/certifications/guvi-bootstrap.png";
import eduTantrImage from "../assets/certifications/edu-tantr-python-powerbi.jpg";
import oneMillionPromptersImage from "../assets/certifications/one-million-prompters.jpg";

const certificationYears = [
  {
    year: "2027",
    certificates: [
      {
        id: "one-million-prompters",
        title: "One Million Prompters",
        organization: "Dubai Future Foundation",
        date: "January 2027",
        image: oneMillionPromptersImage,
        description: "Completed the One Million Prompters Initiative by Dubai Future Foundation.Learned the fundamentals of Artificial Intelligence and Generative AI.Developed prompt engineering skills to create clear and effective AI prompts."
      },
    ],
  },
  { year: "2026",
    certificates: [
      {
        id: "deloitte",
        title: "Data Analytics Job Simulation",
        organization: "Deloitte – Forage",
        date: "May 2026",
        image: deloitteImage,
        description:
          "Completed a practical job simulation focused on data analytics. Explored business-oriented analytical tasks and problem-solving approaches. Gained exposure to working with data in realistic scenarios. Strengthened my understanding of analytical thinking and data-driven decisions. Learned how data analysis supports business insights.",
      },
      {
        id: "uiux-webinar",
        title: "UI/UX Webinar",
        organization: "Brand Monk Academy",
        date: "June 2026",
        image: webinarImage,
        description:
          "Participated in a learning session focused on UI/UX design. Explored the fundamentals of user interface design. Learned about user experience and usability principles. Gained exposure to design concepts and practical approaches. Strengthened my understanding of user-centred digital experiences.",
      },
      {
        id: "full-stack-python",
        title: "Full Stack Python",
        organization: "Refinement Software Solutions Pvt. Ltd.",
        date: "June – August 2026",
        image: fullStackImage,
        description:
          "Completed Full Stack Python training. Strengthened my Python programming fundamentals. Explored frontend and backend development concepts. Practised application development through training activities. Built a stronger foundation for full-stack development.",
      },
      {
        id: "python-internship",
        title: "Python Internship Training",
        organization: "Refinement Software Solutions Pvt. Ltd.",
        date: "September – October 2026",
        image: pythonInternshipImage,
        description:
          "Completed practical Python internship training. Applied programming concepts through hands-on exercises. Explored application logic and data handling. Worked on practical development activities during the internship. Improved my confidence in Python programming.",
      },
      {
        id: "n8n",
        title: "Essentials: Your First Workflows",
        organization: "n8n Academy",
        date: "December 2026",
        image: n8nImage,
        description:
          "Completed the n8n101 Essentials learning programme. Learned the fundamentals of workflow automation. Explored nodes, connections, and workflow execution. Understood how different applications can work together through automation. Built a foundation for creating practical automated workflows.",
      },
    ],
  },
  {
    year: "2025",
    certificates: [
      {
        id: "uiux-design",
        title: "UI/UX Design",
        organization:
          "GUVI HCL & Vivekanandha College of Engineering for Women",
        date: "January – May 2025",
        image: uiuxImage,
        description:
          "Completed a UI/UX design learning programme. Explored user interface design fundamentals. Learned about user experience, usability, and visual structure. Developed an understanding of digital product design workflows. Strengthened my foundation in creating user-focused interfaces.",
      },
      {
        id: "edu-tantr",
        title: "Python with Power BI Internship",
        organization: "EDU TANTR",
        date: "February ? April 2025",
        image: eduTantrImage,
        description:
          "Completed a three-month internship focused on Python and Power BI. Gained practical exposure to Python programming concepts. Learned to work with data using Microsoft Power BI. Explored data analysis and visualization workflows. Strengthened my foundation in Python and business intelligence tools.",
      },
      {
        id: "jeevisoft",
        title: "Data Analytics Internship",
        organization: "Jeevisoft",
        date: "June – July 2025",
        image: jeevisoftImage,
        description:
          "Completed a Data Analytics internship. Gained practical exposure to data-related tasks. Worked with collected information and analytical activities. Developed an understanding of data handling and reporting workflows. Improved my practical knowledge of data analytics.",
      },
    ],
  },
  {
    year: "2024",
    certificates: [
      {
        id: "wordpress",
        title: "Build a Free Website with WordPress",
        organization: "Coursera Project Network",
        date: "July 2024",
        image: wordpressImage,
        description:
          "Completed a guided WordPress website-building project. Learned the basics of creating a website with WordPress. Explored website structure and content management. Practised using website-building tools and features. Gained introductory experience in website development.",
      },
      {
        id: "google-generative-ai",
        title: "Generative AI for Educators",
        organization: "Google",
        date: "July 16, 2024",
        image: googleAiImage,
        description:
          "Completed Google's Generative AI for Educators course. Explored the fundamentals of generative AI and its educational applications. Learned how AI tools can support teaching and learning activities. Gained an introduction to responsible and effective AI usage. Completed the two-hour course with a score of 83.",
      },
      {
        id: "typewriting",
        title: "Junior Grade Typewriting – English",
        organization: "Government of Tamil Nadu",
        date: "August 2024",
        image: typewritingImage,
        description:
          "Successfully completed the Junior Grade English Typewriting examination. Achieved First Class. Demonstrated English typing proficiency through the examination. Developed accuracy and consistency in typing. Earned a recognised state-level examination certification.",
        linkedinUrl: "https://lnkd.in/p/gS6g7p9H",
      },
      {
        id: "guvi-mysql",
        title: "MySQL",
        organization: "GUVI",
        date: "September 21, 2024",
        image: mysqlImage,
        description:
          "Completed a MySQL certification through GUVI. Gained foundational knowledge of relational databases. Explored SQL queries and database operations. Learned how to retrieve and manage structured data. Strengthened my understanding of database fundamentals.",
      },
      {
        id: "guvi-bootstrap",
        title: "Bootstrap",
        organization: "GUVI",
        date: "September 21, 2024",
        image: bootstrapImage,
        description:
          "Completed a Bootstrap certification through GUVI. Learned the fundamentals of the Bootstrap framework. Explored responsive layout and grid concepts. Gained exposure to ready-made components for web interfaces. Strengthened my foundation in responsive web design.",
      },
    ],
  },
];

function CertificationsPage() {
  const [activeYear, setActiveYear] = useState("2026");

  useEffect(() => {
    const sections = certificationYears
      .map(({ year }) => document.getElementById(`cert-year-${year}`))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visibleSections.length > 0) {
          setActiveYear(
            visibleSections[0].target.id.replace("cert-year-", "")
          );
        }
      },
      {
        rootMargin: "-18% 0px -65% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToYear = (year) => {
    document.getElementById(`cert-year-${year}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setActiveYear(year);
  };

  return (
    <main className="certifications-page">
      <div className="certifications-page-inner">
        <header className="certifications-page-heading">
          <h1>Certifications</h1>
          <p>
            Every certificate marks a step forward.
          </p>
        </header>

        <div className="certifications-page-divider" />

        <div className="certifications-page-container">
          <aside className="certifications-page-sidebar">
          <span className="certifications-sidebar-heading">
            On This Page
          </span>

          <nav aria-label="Certification years">
            {certificationYears.map(({ year }) => (
              <button
                key={year}
                type="button"
                className={`certifications-year-link ${
                  activeYear === year ? "active" : ""
                }`}
                onClick={() => scrollToYear(year)}
                aria-current={activeYear === year ? "location" : undefined}
              >
                <span className="certifications-year-dot" />
                {year}
              </button>
            ))}
          </nav>
        </aside>

        <div className="certifications-page-content">
          {certificationYears.map(({ year, certificates }) => (
            <section
              className="certifications-year-section"
              id={`cert-year-${year}`}
              key={year}
            >
              <div className="certifications-year-heading">
                <h2>{year}</h2>
                <span>
                  {String(certificates.length).padStart(2, "0")}{" "}
                  {certificates.length === 1
                    ? "CERTIFICATION"
                    : "CERTIFICATIONS"}
                </span>
              </div>

              <div className="certifications-timeline">
                {certificates.map((certificate) => (
                  <article
                    className="certifications-detail-item"
                    key={certificate.id}
                  >
                    <div className="certifications-detail-main">
                      <div className="certifications-detail-title-row">
                        <Award
                          className="certifications-detail-icon"
                          size={18}
                          strokeWidth={1.6}
                        />
                        <h3>{certificate.title}</h3>
                      </div>

                      <p className="certifications-organization">
                        {certificate.organization}
                      </p>

                      <span className="certifications-date">
                        {certificate.date}
                      </span>

                      <p className="certifications-detail-description">
                        {certificate.description}
                      </p>

                      <a
                        className="certifications-view-link"
                        href="https://www.linkedin.com/in/senthamilbharathi-k-58a504410/details/certifications/"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Certification
                        <ExternalLink size={14} />
                      </a>
                    </div>

                    <div className="certifications-detail-image">
                      <img
                        src={certificate.image}
                        alt={`${certificate.title} certificate`}
                        loading="lazy"
                      />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
        </div>
      </div>
    </main>
  );
}

export default CertificationsPage;

