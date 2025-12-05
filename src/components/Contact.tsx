import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaLinkedin, FaGithub, FaFacebook } from 'react-icons/fa';
import './Contact.css';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setFormData({ name: '', email: '', message: '' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const socialLinks = [
    { icon: FaLinkedin, name: 'LinkedIn', href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: FaGithub, name: 'GitHub', href: 'https://github.com', label: 'GitHub' },
    { icon: FaFacebook, name: 'Facebook', href: 'https://facebook.com', label: 'Facebook' }
  ];

  return (
    <section id="contact" className="contact">
      <motion.div
        className="contact-container"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div className="contact-title" variants={itemVariants}>
          <h2>Get In Touch</h2>
          <p>I'd love to hear from you. Feel free to reach out!</p>
        </motion.div>

        <motion.form className="contact-form" onSubmit={handleSubmit} variants={itemVariants}>
          <motion.div className="form-group" whileHover={{ scale: 1.02 }}>
            <motion.input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
              whileFocus={{ boxShadow: '0 0 20px rgba(102, 126, 234, 0.5)' }}
            />
          </motion.div>

          <motion.div className="form-group" whileHover={{ scale: 1.02 }}>
            <motion.input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
              whileFocus={{ boxShadow: '0 0 20px rgba(102, 126, 234, 0.5)' }}
            />
          </motion.div>

          <motion.div className="form-group" whileHover={{ scale: 1.02 }}>
            <motion.textarea
              name="message"
              placeholder="Your Message"
              rows={5}
              value={formData.message}
              onChange={handleChange}
              required
              whileFocus={{ boxShadow: '0 0 20px rgba(102, 126, 234, 0.5)' }}
            />
          </motion.div>

          <motion.button
            type="submit"
            className="submit-btn"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 20px 40px rgba(102, 126, 234, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </motion.form>

        <motion.div className="social-links" variants={itemVariants}>
          <h3>Follow Me</h3>
          <div className="links-container">
            {socialLinks.map((link, index) => {
              const IconComponent = link.icon;
              return (
                <motion.a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  title={link.name}
                >
                  <IconComponent size={24} />
                </motion.a>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
