import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import './Hero.css';

export default function Hero() {
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="home" className="hero">
      <motion.div
        className="hero-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 ref={textRef} className="hero-title">
          Welcome to My Portfolio
        </motion.h1>
        <motion.p variants={itemVariants} className="hero-subtitle">
          Full-stack Developer | UI/UX Enthusiast | Creative Coder
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="hero-buttons"
          whileHover={{ scale: 1.05 }}
        >
          <motion.a
            href="#projects"
            className="btn btn-primary"
            whileHover={{ scale: 1.1, boxShadow: '0 20px 30px rgba(102, 126, 234, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            style={{ textDecoration: 'none', display: 'inline-block' }}
          >
            View My Work
          </motion.a>
          <motion.a
            href="https://drive.google.com/file/d/1_ewN38shHE-MPUd5EbsbmXIjcCvEli_Z/view"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            whileHover={{ scale: 1.1, boxShadow: '0 20px 30px rgba(102, 126, 234, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            Download Resume
          </motion.a>
        </motion.div>
      </motion.div>

      <motion.div
        className="hero-animation"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 4, repeat: Infinity }}
      >
        <motion.img 
          src="https://i.ibb.co.com/WNXwSd35/Whats-App-Image-2025-11-20-at-2-29-16-AM.jpg"
          alt="Profile"
          className="hero-profile-image"
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 5, -5, 0]
          }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <div className="animated-circle circle-1"></div>
        <div className="animated-circle circle-2"></div>
        <div className="animated-circle circle-3"></div>
      </motion.div>
    </section>
  );
}
