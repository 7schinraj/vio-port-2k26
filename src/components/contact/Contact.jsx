import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { contactInfo } from '../../data/portfolioData';
import SectionTitle from '../common/SectionTitle';
import Button from '../common/Button';
import './Contact.css';

const EMAILJS_SERVICE_ID = 'service_dw0i4co';
const EMAILJS_TEMPLATE_ID = 'template_contact_form';
const EMAILJS_PUBLIC_KEY = 'McKttz6EVjp-yc_eM';

function Contact() {
  const formRef = useRef(null);
  const [formData, setFormData] = useState({
    from_name: '',
    from_email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
      setStatus('sent');
      setFormData({ from_name: '', from_email: '', message: '' });
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  const buttonContent = {
    idle: { text: 'Send Message', icon: <FiSend /> },
    sending: { text: 'Sending...', icon: <FiSend /> },
    sent: { text: 'Sent!', icon: <FiCheck /> },
    error: { text: 'Failed — Try Again', icon: <FiAlertCircle /> },
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionTitle
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? Feel free to reach out!"
        />

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <h3 className="contact__info-title">Contact Information</h3>
            <p className="contact__info-subtitle">
              Let's discuss your next project or opportunity.
            </p>

            <div className="contact__details">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={index}
                    href={item.href}
                    className="contact__detail"
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    <div className="contact__detail-icon">
                      <Icon size={20} />
                    </div>
                    <div>
                      <span className="contact__detail-label">{item.label}</span>
                      <span className="contact__detail-value">{item.value}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </motion.div>

          <motion.form
            ref={formRef}
            className="contact__form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="contact__form-group">
              <label htmlFor="name" className="contact__label">Name</label>
              <input
                type="text"
                id="name"
                name="from_name"
                className="contact__input"
                placeholder="Your name"
                value={formData.from_name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__form-group">
              <label htmlFor="email" className="contact__label">Email</label>
              <input
                type="email"
                id="email"
                name="from_email"
                className="contact__input"
                placeholder="your@email.com"
                value={formData.from_email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="contact__form-group">
              <label htmlFor="message" className="contact__label">Message</label>
              <textarea
                id="message"
                name="message"
                className="contact__input contact__textarea"
                placeholder="Your message..."
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              icon={buttonContent[status].icon}
              disabled={status === 'sending'}
            >
              {buttonContent[status].text}
            </Button>

            {status === 'sent' && (
              <p className="contact__status contact__status--success">
                Message sent successfully! I'll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="contact__status contact__status--error">
                Something went wrong. Please try again or email me directly.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
