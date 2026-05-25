import { useEffect, useRef, useState } from 'react';
import { Send, Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const sectionRef = useRef(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    sectionRef.current?.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.success) {
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setError(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setError('Could not reach the server. Please try again later.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="section contact" id="contact" ref={sectionRef}>
      <div className="container">
        <div className="contact__header reveal">
          <span className="section-label">Get In Touch</span>
          <h2 className="section-title">
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind? I'd love to hear from you. Send me a message and let's create something amazing.
          </p>
        </div>

        <div className="contact__grid">
          {/* Left Info */}
          <div className="contact__info reveal">
            <div className="contact__info-card glass">
              <h3 className="contact__info-title">Contact Information</h3>
              <p className="contact__info-text">
                I'm currently available for freelance work and full-time opportunities. Let's build something incredible together!
              </p>

              <div className="contact__details">
                <div className="contact__detail">
                  <div className="contact__detail-icon"><Mail size={18} /></div>
                  <div>
                    <div className="contact__detail-label">Email</div>
                    <a href="mailto:pramit@example.com" className="contact__detail-value">pramit@example.com</a>
                  </div>
                </div>
                <div className="contact__detail">
                  <div className="contact__detail-icon"><MapPin size={18} /></div>
                  <div>
                    <div className="contact__detail-label">Location</div>
                    <span className="contact__detail-value">India 🇮🇳</span>
                  </div>
                </div>
                <div className="contact__detail">
                  <div className="contact__detail-icon"><Phone size={18} /></div>
                  <div>
                    <div className="contact__detail-label">Phone</div>
                    <span className="contact__detail-value">+91 XXXXX XXXXX</span>
                  </div>
                </div>
              </div>

              <div className="contact__socials">
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact__social" id="contact-github">
                  <Github size={18} />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact__social" id="contact-linkedin">
                  <Linkedin size={18} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact__social" id="contact-twitter">
                  <Twitter size={18} />
                </a>
              </div>

              {/* Availability */}
              <div className="contact__availability">
                <span className="contact__avail-dot" />
                <span>Available for new projects</span>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="contact__form-wrapper reveal">
            {submitted ? (
              <div className="contact__success glass">
                <div className="contact__success-icon">🚀</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out, Pramit will get back to you within 24 hours.</p>
                <button className="btn-primary" onClick={() => setSubmitted(false)}>Send Another</button>
              </div>
            ) : (
              <form className="contact__form glass" onSubmit={handleSubmit} id="contact-form">
                <div className="contact__form-row">
                  <div className="contact__field">
                    <label htmlFor="name" className="contact__label">Your Name</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      className="contact__input"
                      placeholder="John Doe"
                      value={form.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="contact__field">
                    <label htmlFor="email" className="contact__label">Email Address</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      className="contact__input"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="contact__field">
                  <label htmlFor="subject" className="contact__label">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="contact__input"
                    placeholder="Project Inquiry"
                    value={form.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="contact__field">
                  <label htmlFor="message" className="contact__label">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="contact__input contact__textarea"
                    placeholder="Tell me about your project..."
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                {error && (
                  <div className="contact__error">
                    ⚠️ {error}
                  </div>
                )}

                <button type="submit" className="btn-primary contact__submit" id="contact-submit" disabled={sending}>
                  {sending ? (
                    <><span className="contact__spinner" /> Sending...</>
                  ) : (
                    <>Send Message <Send size={18} /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
