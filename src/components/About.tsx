import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import './About.css';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.3 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8 } }
  };

  return (
    <section id="about" className="about">
      <motion.div
        ref={ref}
        className="about-container"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div className="about-text" variants={itemVariants}>
          <h2>About Me</h2>
          <p>
            I'm a passionate developer with expertise in modern web technologies.
            I love creating beautiful, functional web applications that provide
            excellent user experiences.
          </p>
          <p>
            With a background in full-stack development, I've worked on projects
            ranging from small startups to large-scale applications. My focus is
            on writing clean, maintainable code and delivering solutions that exceed expectations.
          </p>
        </motion.div>

        <motion.div className="about-image" variants={itemVariants}>
          <motion.div
            className="image-wrapper"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <img 
              src="https://i.ibb.co.com/WNXwSd35/Whats-App-Image-2025-11-20-at-2-29-16-AM.jpg" 
              alt="Profile" 
              className="profile-image"
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
