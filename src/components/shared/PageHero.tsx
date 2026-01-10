import { motion } from 'framer-motion';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  className?: string;
}

export const PageHero = ({ title, subtitle, backgroundImage, className }: PageHeroProps) => {
  return (
    <section className={`page-hero ${className || ''}`}>
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        />
      )}
      <div className="page-hero-overlay" />
      
      <div className="relative z-10 luxury-container text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-primary text-sm font-medium font-['Inter'] tracking-widest uppercase mb-4"
        >
          {subtitle || 'The Redson Blue'}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-['Inter'] text-4xl md:text-5xl lg:text-6xl font-semibold"
        >
          {title}
        </motion.h1>
      </div>
    </section>
  );
};