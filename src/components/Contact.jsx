import "./Contact.css";

function Contact({
  heading = "Let's talk",
  description = "Have an idea? Let's make it happen",
  buttonText = "Email me",
  showLabel = true,
}) {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-content">
        {showLabel && <span className="contact-label">Contact</span>}

        <h2 className="contact-heading">{heading}</h2>

        {description && (
          <p className="contact-description">{description}</p>
        )}

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=senthamilbharathi12@gmail.com"
          className="contact-email-button"
        >
          {buttonText} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}

export default Contact;
