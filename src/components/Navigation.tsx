import { motion } from 'framer-motion';
import { useState } from 'react';
import './Navigation.css';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' as const }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 + 0.2, duration: 0.5 }
    })
  };

  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } }
  };

  const navItems = ['Home', 'About', 'Projects', 'Skills', 'Contact'];

  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <motion.nav className="navbar" variants={navVariants} initial="hidden" animate="visible">
      <motion.div className="nav-logo" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
        Fahim Ajhar
      </motion.div>

      {/* Desktop Menu */}
      <ul className="nav-menu">
        {navItems.map((item, index) => (
          <motion.li
            key={item}
            custom={index}
            variants={navItemVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.a 
              href={`#${item.toLowerCase()}`} 
              whileHover={{ color: '#00bfff' }}
              onClick={handleNavClick}
            >
              {item}
            </motion.a>
          </motion.li>
        ))}
      </ul>

      {/* Mobile Menu Button */}
      <motion.div
        className="hamburger"
        onClick={() => setIsOpen(!isOpen)}
        whileTap={{ scale: 0.9 }}
      >
        <motion.span
          animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3 }}
        ></motion.span>
        <motion.span
          animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
          transition={{ duration: 0.3 }}
        ></motion.span>
        <motion.span
          animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
          transition={{ duration: 0.3 }}
        ></motion.span>
      </motion.div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="mobile-menu"
          variants={mobileMenuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {navItems.map((item, index) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="mobile-nav-item"
              custom={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={handleNavClick}
              whileHover={{ x: 10, color: '#00bfff' }}
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
}
