import { useState } from "react";
import { Link } from "react-router-dom";
import "./Certifications.css";

import typewritingImage from "../assets/certifications/typewriting-english.jpeg";
import wordpressImage from "../assets/certifications/wordpress-coursera.jpeg";
import uiuxImage from "../assets/certifications/ui-ux-design.jpeg";
import jeevisoftImage from "../assets/certifications/intern.jpeg";
import deloitteImage from "../assets/certifications/deloitte-data-analytics.jpg";
import webinarImage from "../assets/certifications/ui-ux-webinar.jpg";
import fullStackImage from "../assets/certifications/full-stack-python.jpg";
import pythonInternshipImage from "../assets/certifications/python-internship.jpg";
import n8nImage from "../assets/certifications/n8n-first-workflows.jpg";
import mysqlImage from "../assets/certifications/guvi-mysql.png";
import bootstrapImage from "../assets/certifications/guvi-bootstrap.png";
import eduTantrImage from "../assets/certifications/edu-tantr-python-powerbi.jpg";
import googleAiImage from "../assets/certifications/google-generative-ai.jpg";
import oneMillionPromptersImage from "../assets/certifications/one-million-prompters.jpg";


const certifications = [
  {
    id: 1,
    image: typewritingImage,
    title: "Junior Grade Typewriting � English",
    organization: "Government of Tamil Nadu",
    date: "August 2024",
  },
  {
    id: 2,
    image: wordpressImage,
    title: "Build a Free Website with WordPress",
    organization: "Coursera Project Network",
    date: "July 2024",
  },
  {
    id: 3,
    image: uiuxImage,
    title: "UI/UX Design",
    organization: "GUVI HCL & Vivekanandha College of Engineering for Women",
    date: "January � May 2025",
  },
  {
    id: 4,
    image: jeevisoftImage,
    title: "Data Analytics Internship",
    organization: "Jeevisoft",
    date: "June � July 2025",
  },
  {
    id: 5,
    image: deloitteImage,
    title: "Data Analytics Job Simulation",
    organization: "Deloitte � Forage",
    date: "May 2026",
  },
  {
    id: 6,
    image: webinarImage,
    title: "UI/UX Webinar",
    organization: "Brand Monk Academy",
    date: "June 2026",
  },
  {
    id: 7,
    image: fullStackImage,
    title: "Full Stack Python",
    organization: "Refinement Software Solutions Pvt. Ltd.",
    date: "June � August 2026",
  },
  {
    id: 8,
    image: pythonInternshipImage,
    title: "Python Internship Training",
    organization: "Refinement Software Solutions Pvt. Ltd.",
    date: "September � October 2026",
  },
  {
    id: 9,
    image: n8nImage,
    title: "Essentials: Your First Workflows",
    organization: "n8n Academy",
    date: "December 2026",
  },
  {
    id: 10,
    image: googleAiImage,
    title: "Generative AI for Educators",
    organization: "Google",
    date: "July 16, 2024",
  },
  {
    id: 11,
    image: mysqlImage,
    title: "MySQL",
    organization: "GUVI",
    date: "September 21, 2024",
  },
  {
    id: 12,
    image: bootstrapImage,
    title: "Bootstrap",
    organization: "GUVI",
    date: "September 21, 2024",
  },
  {
    id: 13,
    image: eduTantrImage,
    title: "Python with Power BI Internship",
    organization: "EDU TANTR",
    date: "February ? April 2025",
  },
  {
    id: 14,
    image: oneMillionPromptersImage,
    title: "One Million Prompters",
    organization: "Dubai Future Foundation",
    date: "January 2027",
  },
];

function Certifications() {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const closeCertificate = () => setSelectedCertificate(null);

  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">
        <div className="certifications-heading">
          <span className="certifications-label">Certifications</span>
          <div className="certifications-description-row">
            <p>
              Every certificate represents a new skill learned and a milestone achieved.
            </p>
            <Link to="/certifications" className="credentials-link">
              My Credentials <span>→</span>
            </Link>
          </div>
        </div>

        <div className="certifications-grid">
          {certifications.map((certificate) => (
            <article
              key={certificate.id}
              className="certification-card"
            >
              <button
                type="button"
                className="certification-paper-button"
                onClick={() => setSelectedCertificate(certificate)}
                aria-label={`Open ${certificate.title} certificate`}
              >
                <div className="certification-image-wrapper">
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} certificate preview`}
                    className="certification-image"
                    loading="lazy"
                  />
                </div>
                <span className="certification-open-hint">
                  View certificate
                </span>
              </button>

              <div className="certification-details">
                <h3>{certificate.title}</h3>
                <p>{certificate.organization}</p>
                <span className="certification-date">
                  {certificate.date}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedCertificate && (
        <div
          className="certificate-preview-overlay"
          onClick={closeCertificate}
          role="presentation"
        >
          <div
            className="certificate-preview-paper"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCertificate.title} certificate`}
          >
            <button
              type="button"
              className="certificate-preview-close"
              onClick={closeCertificate}
              aria-label="Close certificate"
            >
              �
            </button>

            <img
              src={selectedCertificate.image}
              alt={`${selectedCertificate.title} full certificate`}
              className="certificate-preview-image"
            />
          </div>
        </div>
      )}
    </section>
  );
}

export default Certifications;


