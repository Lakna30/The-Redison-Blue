import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import heroImage from "@/assets/hero-lounge.jpg";

const serviceOptions = [
  { label: "Book A Hotel Service", color: "bg-primary" },
  { label: "Book A Car Transfer", color: "bg-primary" },
  { label: "Book Spa Service", color: "bg-dark" },
];

const HeroSection = () => {
  return (
    <section id="home" className="relative pt-20 bg-dark">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center py-12 lg:py-16">
          {/* Left Content */}
          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="section-title leading-tight text-white"
            >
              Open The Door For A Spacious{" "}
              <span className="text-primary relative inline-flex items-center">
                Living
                <motion.span
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="ml-2 w-4 h-1 mt-3 bg-primary origin-left" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 max-w-md"
            >
              A residence built for those who appreciate the finer things in life. 
              Spacious layouts and well-crafted interiors await.
            </motion.p>
          </div>

          {/* Right - Service Options (Desktop) */}
          <div className="lg:flex flex-col items-end gap-4">
            {serviceOptions.map((option, index) => (
              <motion.div 
                key={option.label}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group relative w-full max-w-[220px]"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-sm font-medium text-white group-hover:text-primary transition-colors">
                    {option.label}
                  </span>
                  <div className="flex items-center justify-center w-6 h-6 rounded-sm bg-primary group-hover:bg-white transition-colors">
                    <ChevronRight className="w-4 h-4 text-white group-hover:text-primary transition-colors" />
                  </div>
                </div>
                <div className="absolute -bottom-2 left-0 w-full h-px bg-gray-600">
                  <motion.div 
                    className="h-full bg-white/10" 
                    initial={{ scaleX: 0 }} 
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Image - Full Width */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="relative w-full"
      >
        <img
          src={heroImage}
          alt="Luxury hotel lounge"
          className="w-full h-[300px] sm:h-[400px] lg:h-[500px] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark/30 to-transparent" />
      </motion.div>

      {/* Service Icons - White Background */}
      <div className="bg-background">
        <div className="section-container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 py-12"
          >
            {[
              { icon: "🔒", title: "No extra", subtitle: "Charge" },
              { icon: "🚗", title: "Car", subtitle: "Port Service" },
              { icon: "🏛️", title: "Masseur", subtitle: "& Spa" },
              { icon: "📶", title: "Free", subtitle: "WiFi Service" },
            ].map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9 + index * 0.1 }}
                className="flex items-center gap-3 text-sm"
              >
                <span className="text-2xl">{service.icon}</span>
                <div>
                  <p className="font-medium text-foreground">{service.title}</p>
                  <p className="text-muted-foreground text-xs">{service.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
