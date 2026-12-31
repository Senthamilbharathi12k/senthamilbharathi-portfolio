import "./Experience.css";

import eduTantrLogo from "../assets/company-logos/edu tantr-logo.jpg";
import jeevisoftLogo from "../assets/company-logos/js-logos.jpg";
import refinementLogo from "../assets/company-logos/RSS-logo.jpg";

const experiences = [
{
id: 1,
organization: "EDU TANTR",
period: "Feb 2025 – Apr 2025",
role: "Data Analyst Intern",
description:
"Collected student feedback through forms and interviews, studied course preferences and organized customer data using Excel.",
technologies: ["Python", "Excel"],
logo: eduTantrLogo,
},
{
id: 2,
organization: "Jeevisoft",
period: "Jun 2025 – Jul 2025",
role: "Data Analytics Intern",
description:
"Worked on customer acquisition challenges through student interactions, data collection and analysis of course preferences.",
technologies: ["Power BI", "Excel", "SQL"],
logo: jeevisoftLogo,
},
{
id: 3,
organization: "Refinement Software Solutions Pvt. Ltd.",
period: "Sep 2026 – Oct 2026",
role: "Python Internship Training",
description:
"Developed a Hostel Student Management System mini project by writing and executing Python code in Jupyter Notebook.",
technologies: ["Python", "Jupyter Notebook"],
logo: refinementLogo,
},
];

function Experience() {
return (
<section className="experience-section" id="experience">
<div className="experience-container">
<div className="experience-heading">
<div className="experience-heading-main">
<span className="experience-label">Experience</span>
<h2>Where I've worked</h2>
<p>
A journey of learning, practical experience, and continuous growth.
</p>
</div>

<a className="experience-story-link" href="/about">
Full story <span aria-hidden="true">→</span>
</a>
</div>

<div className="experience-list">
{experiences.map((item) => (
<article className="experience-row" key={item.id}>
<div className="experience-organization">
<img
className="experience-logo"
src={item.logo}
alt={item.organization + " logo"}
/>

<div className="experience-company-info">
<h3>{item.organization}</h3>
<span>{item.period}</span>
</div>
</div>

<div className="experience-role-info">
<h4>{item.role}</h4>
<p>{item.description}</p>
</div>

<div className="experience-technologies">
{item.technologies.map((technology) => (
<span className="experience-tag" key={technology}>
{technology}
</span>
))}
</div>
</article>
))}
</div>
</div>
</section>
);
}

export default Experience;

