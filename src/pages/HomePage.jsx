import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Testimonials from '../components/Testimonials';
import CaseStudies from '../components/CaseStudies';
import About from '../components/About';

export default function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <Hero />
      <Services />
      <Testimonials />
      <CaseStudies />
      <About />
    </motion.div>
  );
}
