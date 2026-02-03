"use client";

import { useState, FormEvent, ChangeEvent, useEffect } from "react";
import { ContactInfo } from "../types";
import { storageService } from "../lib/storage";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const contactInfo: ContactInfo[] = [
    {
      platform: "Gmail",
      icon: "✉️",
      link: "mailto:rayimbeknarziyev2@gmail.com",
      text: "rayimbeknarziyev2@gmail.com",
    },
    {
      platform: "Telegram",
      icon: "📱",
      link: "https://t.me/Rayimbek_Sanjarovich",
      text: "@Rayimbek_Sanjarovich",
    },
    {
      platform: "Instagram",
      icon: "📸",
      link: "https://instagram.com/23.sanjarovich",
      text: "23.sanjarovich",
    },
  ];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus({ type: null, message: "" });

    try {
      // Form validation
      if (
        !formData.name.trim() ||
        !formData.email.trim() ||
        !formData.message.trim()
      ) {
        throw new Error("Iltimos, barcha maydonlarni to'ldiring");
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error("Iltimos, to'g'ri email manzil kiriting");
      }

      // Save message to localStorage
      storageService.saveMessage({
        name: formData.name.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });

      setSubmitStatus({
        type: "success",
        message:
          "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanaman.",
      });

      // Formani tozalash
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Xatolik:", error);
      setSubmitStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Xabar yuborishda xatolik yuz berdi. Iltimos, qayta urinib ko'ring.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isClient) {
    return (
      <div className="contact-page">
        <div className="container">
          <div className="loading">
            <p>Yuklanmoqda...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header">
          <h1>Get In Touch</h1>
          <p>
            Feel free to reach out for collaborations or just a friendly hello
          </p>
        </div>

        <div className="contact-content">
          {/* Contact Cards */}
          <div className="contact-cards">
            {contactInfo.map((contact) => (
              <div key={contact.platform} className="contact-card card">
                <div className="contact-icon">
                  <span role="img" aria-label={contact.platform}>
                    {contact.icon}
                  </span>
                </div>
                <div className="contact-details">
                  <h3>{contact.platform}</h3>
                  <a
                    href={contact.link}
                    target={contact.platform === "Gmail" ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    className="contact-link"
                  >
                    {contact.text}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="contact-form-container card">
            <h2>Send me a message</h2>

            {/* Status Message */}
            {submitStatus.type && (
              <div className={`status-message ${submitStatus.type}`}>
                {submitStatus.message}
              </div>
            )}

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Name *</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email *</label>
                <input
                  type="email"
                  id="email"
                  placeholder="your@email.com"
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder="Your message here..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                ></textarea>
              </div>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Yuborilmoqda..." : "Send Message"}
              </button>
              <p className="form-note">* Required fields</p>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-page {
          padding: 4rem 0;
        }

        .loading {
          text-align: center;
          padding: 4rem 0;
          color: var(--text-light);
        }

        .contact-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .contact-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
        }

        .contact-card {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }

        .contact-card:hover {
          transform: translateY(-4px);
        }

        .contact-icon {
          font-size: 2rem;
        }

        .contact-details h3 {
          margin-bottom: 0.5rem;
          color: var(--primary);
        }

        .contact-link {
          color: var(--text-light);
          transition: color 0.3s ease;
        }

        .contact-link:hover {
          color: var(--primary);
        }

        .contact-form-container {
          padding: 2rem;
        }

        .contact-form-container h2 {
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .status-message {
          padding: 1rem;
          border-radius: var(--radius-md);
          margin-bottom: 1.5rem;
          text-align: center;
          font-weight: 500;
        }

        .status-message.success {
          background-color: #d1fae5;
          color: #065f46;
          border: 1px solid #a7f3d0;
        }

        .status-message.error {
          background-color: #fee2e2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-group label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 500;
          color: var(--text-dark);
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-md);
          font-size: 1rem;
          transition: border-color 0.3s ease;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: var(--primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }

        .form-textarea {
          resize: vertical;
        }

        .form-input:disabled,
        .form-textarea:disabled {
          background-color: var(--surface);
          cursor: not-allowed;
        }

        .btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .form-note {
          margin-top: 1rem;
          font-size: 0.875rem;
          color: var(--text-light);
          text-align: center;
        }

        @media (min-width: 768px) {
          .contact-content {
            grid-template-columns: 1fr 1fr;
          }

          .contact-cards {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ContactPage;
