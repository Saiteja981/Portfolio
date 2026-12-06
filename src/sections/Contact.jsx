
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

import {
  Mail,
  MapPin,
  Send,
  Download,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  LoaderCircle,
  FileText
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin
} from "react-icons/fa";

import SectionTitle from "../components/SectionTitle.jsx";
import { personalInfo } from "../data/portfolioData.js";

function Contact() {
  const formRef = useRef(null);

  const [sending, setSending] = useState(false);

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const contactDetails = [
    {
      title: "Email",
      description: personalInfo.email,
      icon: Mail,
      link: personalInfo.email
        ? `mailto:${personalInfo.email}`
        : ""
    },
    {
      title: "Location",
      description: personalInfo.location,
      icon: MapPin,
      link: ""
    },
    {
      title: "LinkedIn",
      description: "Connect with me professionally",
      icon: FaLinkedin,
      link: personalInfo.linkedin
    },
    {
      title: "GitHub",
      description: "Explore my development projects",
      icon: FaGithub,
      link: personalInfo.github
    }
  ];

  // Send Contact Message
  const handleSubmit = async (event) => {
    event.preventDefault();

    if (sending) return;

    setStatus({
      type: "",
      message: ""
    });

    const serviceId =
      import.meta.env.VITE_EMAILJS_SERVICE_ID;

    const templateId =
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID;

    const publicKey =
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    // Check EmailJS configuration
    if (
      !serviceId ||
      !templateId ||
      !publicKey ||
      [serviceId, templateId, publicKey].some(
        (value) => value.startsWith("YOUR_")
      )
    ) {
      setStatus({
        type: "error",
        message:
          "The contact form is not configured yet. Please contact me directly by email."
      });

      return;
    }

    // Validate form fields
    const formData = new FormData(formRef.current);

    const name = String(
      formData.get("from_name") || ""
    ).trim();

    const subject = String(
      formData.get("subject") || ""
    ).trim();

    const message = String(
      formData.get("message") || ""
    ).trim();

    if (!name || !subject || !message) {
      setStatus({
        type: "error",
        message: "Please complete all the required fields."
      });

      return;
    }

    setSending(true);

    try {
      await emailjs.sendForm(
        serviceId,
        templateId,
        formRef.current,
        {
          publicKey: publicKey
        }
      );

      setStatus({
        type: "success",
        message:
          "Thank you! Your message has been sent successfully."
      });

      formRef.current.reset();

    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus({
        type: "error",
        message:
          "Unable to send your message. Please try again or contact me directly."
      });

    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      className="portfolio-section contact-section"
    >
      <div className="section-container">

        <SectionTitle
          subtitle="LET'S CONNECT"
          title="Get In Touch"
          description="Open to internships, collaborations and opportunities to learn and grow."
        />

        <div className="contact-grid">

          {/* Left Contact Information */}
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h3>Let's work together</h3>

            <p className="contact-intro">
              Have an internship opportunity, project idea
              or collaboration in mind? Feel free to reach
              out. I am always interested in learning,
              connecting and building innovative solutions.
            </p>

            {/* Contact Cards */}
            <div className="contact-cards">

              {contactDetails.map((item) => {
                const Icon = item.icon;

                const content = (
                  <>
                    <div className="contact-card-icon">
                      <Icon size={23} />
                    </div>

                    <div className="contact-card-info">
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>

                    {item.link && (
                      <ArrowUpRight
                        size={18}
                        className="contact-arrow"
                      />
                    )}
                  </>
                );

                return item.link ? (
                  <a
                    key={item.title}
                    href={item.link}
                    target={
                      item.title === "Email"
                        ? undefined
                        : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="contact-card"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.title}
                    className="contact-card"
                  >
                    {content}
                  </div>
                );
              })}

            </div>

            {/* Resume Section */}
            <div className="contact-resume">

              <h4>Interested in my profile?</h4>

              <p>
                View or download my resume to learn more
                about my education, technical skills,
                projects and certifications.
              </p>

              <div className="resume-actions">

                <a
                  href={personalInfo.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="secondary-btn"
                >
                  <FileText size={18} />
                  View Resume
                </a>

                <a
                  href={personalInfo.resume}
                  download
                  className="primary-btn"
                >
                  <Download size={18} />
                  Download Resume
                </a>

              </div>

            </div>

          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            className="contact-form-wrapper"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >

            <h3>Send me a message</h3>

            <p className="form-description">
              Fill out the form below to get in touch.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="contact-form"
            >

              <fieldset disabled={sending}>

                {/* Name */}
                <div className="form-group">

                  <label htmlFor="from_name">
                    Your Name <span>*</span>
                  </label>

                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    placeholder="Enter your name"
                    autoComplete="name"
                    maxLength={100}
                    required
                  />

                </div>

                {/* Email */}
                <div className="form-group">

                  <label htmlFor="from_email">
                    Email Address <span>*</span>
                  </label>

                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    maxLength={200}
                    required
                  />

                </div>

                {/* Subject */}
                <div className="form-group">

                  <label htmlFor="subject">
                    Subject <span>*</span>
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Internship / Collaboration"
                    maxLength={150}
                    required
                  />

                </div>

                {/* Message */}
                <div className="form-group">

                  <label htmlFor="message">
                    Message <span>*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    placeholder="Write your message here..."
                    rows={6}
                    maxLength={3000}
                    required
                  />

                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="contact-submit-btn"
                  disabled={sending}
                >

                  {sending ? (
                    <>
                      <LoaderCircle
                        size={20}
                        className="loading-spinner"
                      />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={19} />
                      Send Message
                    </>
                  )}

                </button>

              </fieldset>

              {/* Success or Error Message */}
              {status.message && (
                <div
                  className={`form-status ${status.type}`}
                  role={
                    status.type === "error"
                      ? "alert"
                      : "status"
                  }
                >

                  {status.type === "success" ? (
                    <CheckCircle2 size={22} />
                  ) : (
                    <AlertCircle size={22} />
                  )}

                  <p>{status.message}</p>

                </div>
              )}

              <p className="form-privacy">
                Your contact details are used to respond
                to your message.
              </p>

            </form>

          </motion.div>

        </div>

      </div>
    </section>
  );
}

export default Contact;
