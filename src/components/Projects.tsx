import { motion } from 'framer-motion';
import './Projects.css';

export default function Projects() {
  const projects = [
   
    {
      id: 2,
      title: 'Warm paws',
      description: 'A winter pet care platform offering tips, products, and services to keep your pets safe and cozy during the cold season.',
      tags: ['React', 'Firebase', 'Tailwind CSS',],
      image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?w=500&h=300&fit=crop',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      liveLink: 'https://example-social.com',
      github: 'https://github.com/ajhar-07/warm-paws.git'
    },
    {
      id: 3,
      title: 'FinEase',
      description: 'FinEase is a personal finance management web application where users can efficiently manage their income, expenses, and savings goals.',
      tags: ['React', 'Redux', 'Drag-drop', 'API'],
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=500&h=300&fit=crop',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      liveLink: 'https://finease-35aa3.web.app/',
      github: 'https://github.com/ajhar-07/finease-client.git'
    },
    {
      id: 4,
      title: 'sellpure',
      description: 'Weather application with real-time data, 7-day forecasting, interactive maps, and geolocation support for a seamless weather experience.',
      tags: ['React', 'API', 'Charts', 'Geolocation'],
      image: 'https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=300&fit=crop',
      color: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      liveLink: 'https://sellpure.vercel.app/',
      github: 'https://github.com/ajhar-07/my-task.git'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="projects" className="projects">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="projects-header"
      >
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Explore some of my recent work and creations</p>
      </motion.div>

      <motion.div
        className="projects-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="project-card"
            variants={cardVariants}
            whileHover={{ y: -15, boxShadow: '0 40px 80px rgba(0, 0, 0, 0.4)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            <motion.div
              className="project-image"
              layoutId={`project-${project.id}`}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <img src={project.image} alt={project.title} className="project-img" />
              <motion.div
                className="project-overlay"
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <p>View Project</p>
              </motion.div>
            </motion.div>
            
            <div className="project-content">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                {project.title}
              </motion.h3>
              
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {project.description}
              </motion.p>
              
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <motion.span
                    key={tag}
                    className="tag"
                    whileHover={{ 
                      scale: 1.1, 
                      backgroundColor: '#667eea', 
                      color: 'white',
                      boxShadow: '0 5px 15px rgba(102, 126, 234, 0.4)'
                    }}
                  >
                    {tag}
                  </motion.span>
                ))}
              </div>

              <div className="project-buttons">
                <motion.a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-live"
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>🌐</span> Live Link
                </motion.a>
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-github"
                  whileHover={{ scale: 1.05, x: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>🐙</span> GitHub
                </motion.a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
