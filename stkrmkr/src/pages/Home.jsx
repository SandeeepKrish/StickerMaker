import { motion } from "framer-motion";
import Hero from "../components/Hero";
import AnimatedSection from "../components/AnimatedSection";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <Hero />
      <AnimatedSection />
      
    </motion.div>
  );
}
