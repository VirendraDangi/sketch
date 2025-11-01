import React from 'react';
import  { motion } from 'framer-motion';
import type { Variants } from "framer-motion";
// Assume these are imported from your actual component files/library
// import { BackgroundLines } from './ui/background-lines';
// import { HoverBorderGradient } from './ui/hover-border-gradient';

// Replace with your actual implementation/imports
const BackgroundLines = ({ children, className }: { children: React.ReactNode, className: string }) => <div className={className}>{children}</div>;
const HoverBorderGradient = ({ children, containerClassName, as, onClick, className, duration }: any) => <button className={className} onClick={onClick}>{children}</button>;

// Define Framer Motion variants for staggered animation
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2, // Delay between child animations
    },
  },
};

// Variants for individual elements (Fade in and rise up)
const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0, filter: "blur(4px)" },
  visible: { 
    y: 0, 
    opacity: 1, 
    filter: "blur(0px)",
    transition: {
        type: "spring", // Use a spring effect for a nicer feel
        stiffness: 100,
        damping: 20
    }
  },
};

interface HeroSectionProps {
    handleCreateBoard: () => void;
}

const AnimatedHeroSection: React.FC<HeroSectionProps> = ({ handleCreateBoard }) => {
  return (
    // Use motion.section as the container for the stagger effect
    <motion.section 
      className="h-screen w-full relative"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <BackgroundLines className="h-full w-full bg-gray-900 flex items-center justify-center flex-col px-4">
        
        {/* Animated Main Title */}
        <motion.h2 
          className="bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-700 to-neutral-300 dark:from-neutral-300 dark:to-white text-2xl md:text-4xl lg:text-7xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight"
          variants={itemVariants}
        >
          Draw Together, Create Together
        </motion.h2>
        
        {/* Animated Subtext */}
        <motion.p 
          className="max-w-xl mx-auto text-sm md:text-lg text-neutral-400 dark:text-neutral-400 text-center mb-8"
          variants={itemVariants}
        >
          The collaborative whiteboard that brings your ideas to life <br />
          Draw, chat, and brainstorm in real-time with your team
        </motion.p>
        
        {/* Animated Button (Wrapping HoverBorderGradient with motion.div) */}
        <motion.div variants={itemVariants}>
          <HoverBorderGradient
            duration={0.5}
            containerClassName="rounded-full"
            as="button"
            onClick={handleCreateBoard}
            className="dark:bg-black cursor-pointer bg-gray-700 text-white dark:text-white flex items-center space-x-2 px-6 py-3"
          >
            <span>Start Drawing</span>
          </HoverBorderGradient>
        </motion.div>
        
      </BackgroundLines>
    </motion.section>
  );
};

export default AnimatedHeroSection;