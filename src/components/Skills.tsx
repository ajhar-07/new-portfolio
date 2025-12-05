import { motion } from 'framer-motion';
import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import './Skills.css';

export default function Skills() {
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const skillBars = skillsRef.current?.querySelectorAll('.skill-progress');
    if (skillBars) {
      gsap.fromTo(
        skillBars,
        { width: 0 },
        {
          width: 'var(--progress)',
          duration: 2,
          ease: 'power2.inOut',
          stagger: 0.1
        }
      );
    }
  }, []);

  const skillCategories = [
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML', percentage: 95 },
        { name: 'CSS', percentage: 90 },
        { name: 'React', percentage: 92 },
        { name: 'Next.js', percentage: 88 },
        { name: 'Tailwind', percentage: 89 }
      ]
    },
    {
      category: 'Backend',
      skills: [
        { name: 'Express.js', percentage: 85 },
        { name: 'Node.js', percentage: 87 },
        { name: 'Firebase', percentage: 82 },
        { name: 'CORS', percentage: 80 }
      ]
    },
    {
      category: 'Database',
      skills: [
        { name: 'MongoDB', percentage: 86 }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const skillVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="skills" className="skills">
      <motion.h2
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Skills & Expertise
      </motion.h2>

      <motion.div
        ref={skillsRef}
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skillCategories.map((category) => (
          <motion.div
            key={category.category}
            className="skill-category"
            variants={categoryVariants}
          >
            <h3 className="category-title">{category.category}</h3>
            <div className="skills-container">
              {category.skills.map((skill) => (
                <motion.div key={skill.name} className="skill-item" variants={skillVariants}>
                  <div className="skill-header">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-percentage">{skill.percentage}%</span>
                  </div>
                  <div className="skill-bar">
                    <motion.div
                      className="skill-progress"
                      style={{ '--progress': `${skill.percentage}%` } as React.CSSProperties}
                      animate={{
                        boxShadow: [
                          '0 0 10px rgba(102, 126, 234, 0.5)',
                          '0 0 20px rgba(102, 126, 234, 0.8)',
                          '0 0 10px rgba(102, 126, 234, 0.5)'
                        ]
                      }}
                      transition={{ duration: 3, repeat: Infinity }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="skills-stats"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        viewport={{ once: true }}
      >
        <motion.div className="stat" whileHover={{ scale: 1.1 }}>
          <h3>50+</h3>
          <p>Projects Completed</p>
        </motion.div>
        <motion.div className="stat" whileHover={{ scale: 1.1 }}>
          <h3>30+</h3>
          <p>Happy Clients</p>
        </motion.div>
        <motion.div className="stat" whileHover={{ scale: 1.1 }}>
          <h3>5+</h3>
          <p>Years Experience</p>
        </motion.div>
      </motion.div>
    </section>
  );
}
