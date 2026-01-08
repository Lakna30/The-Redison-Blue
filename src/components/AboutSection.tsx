import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";
import aboutRestaurant from "@/assets/about-restaurant.jpg";

const services = [
  {
    icon: "🍽️",
    title: "Restaurant Service",
    description: "Exquisite dining experience with international cuisine prepared by award-winning chefs.",
  },
  {
    icon: "💆",
    title: "SPA & Wellness",
    description: "Rejuvenate your body and mind with our premium spa treatments and wellness programs.",
  },
  {
    icon: "🛏️",
    title: "The Best Room",
    description: "Luxuriously appointed rooms with premium amenities and stunning views.",
  },
  {
    icon: "🍸",
    title: "Lounge Bar",
    description: "Relax in our sophisticated lounge bar with premium cocktails and live entertainment.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative bg-dark text-primary-foreground">
      {/* Main About Section */}
      <div className="section-container py-16 lg:py-24">
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="space-y-6"
          >
            <h2 className="section-title">About Us</h2>
            <p className="text-primary-foreground/70 leading-relaxed">
              For over two decades, The Redson Blue has been the epitome of luxury hospitality. 
              Our commitment to excellence and attention to detail has made us a preferred 
              destination for discerning travelers from around the world.
            </p>
            <p className="text-primary-foreground/70 leading-relaxed">
              Every corner of our establishment reflects our dedication to creating 
              unforgettable experiences, from our meticulously designed rooms to our 
              world-class amenities.
            </p>
            <Button variant="hero" size="lg">
              Explore
            </Button>

            {/* Rating */}
            <div className="pt-6">
              <p className="font-heading text-xl">Classic Room and Interior</p>
              <div className="flex items-center gap-1 mt-2">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-primary">★</span>
                ))}
              </div>
              <p className="text-sm text-primary-foreground/60 mt-2">Excellent, 5000+ reviews</p>
              <div className="flex items-center mt-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-secondary border-2 border-dark flex items-center justify-center text-xs"
                    >
                      👤
                    </div>
                  ))}
                </div>
                <p className="text-xs text-primary-foreground/60 ml-3">
                  Trusted by people globally
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-elegant-xl">
              <img
                src={aboutRestaurant}
                alt="Restaurant interior"
                className="w-full h-[300px] lg:h-[400px] object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* Services Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-12 lg:mt-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className="bg-dark-section rounded-xl p-6 hover:bg-primary/10 transition-colors duration-300"
            >
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">{service.icon}</span>
              </div>
              <h3 className="font-heading text-lg font-semibold mb-2">{service.title}</h3>
              <p className="text-primary-foreground/60 text-sm leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
