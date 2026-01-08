import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import roomSuite from "@/assets/room-suite.jpg";
import roomBedroom from "@/assets/room-bedroom.jpg";

const benefits = [
  {
    number: "1",
    title: "Provide the best choice of Room.",
    description: "Experience luxury accommodations with premium amenities designed for your comfort and convenience.",
  },
  {
    number: "2",
    title: "Low price with Best Quality.",
    description: "Enjoy exceptional value with our competitive pricing that doesn't compromise on quality or service.",
  },
  {
    number: "3",
    title: "Restaurant Service.",
    description: "Savor exquisite culinary experiences with our world-class restaurant featuring international cuisine.",
  },
];

const reviews = [
  { name: "Emily Fisher", rating: "4.5", position: "top-4 right-4" },
  { name: "Albert Flores", rating: "4.2", position: "top-1/3 left-0" },
  { name: "Devon Lane", rating: "4.8", position: "bottom-8 right-8" },
];

const WhyStaySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-16 lg:py-24 bg-secondary/30">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="section-title mb-4">
            Why You Should <span className="text-primary">Stay Here</span>
          </h2>
          <p className="section-subtitle mx-auto">
            We offer more than just accommodation - we offer an experience that will make your stay truly memorable.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Benefits List */}
          <div className="space-y-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.number}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2 }}
                className="group"
              >
                <div className="flex items-start gap-4">
                  <span className="text-4xl font-heading text-primary/20 group-hover:text-primary transition-colors">
                    {benefit.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image with Overlapping Image and Review Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="relative"
          >
            {/* Main Image */}
            <div className="rounded-2xl overflow-hidden shadow-elegant-lg">
              <img
                src={roomSuite}
                alt="Luxury suite"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
            </div>

            {/* Overlapping Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -left-8 lg:-left-12 w-[180px] lg:w-[220px] rounded-xl overflow-hidden shadow-elegant-xl border-4 border-background"
            >
              <img
                src={roomBedroom}
                alt="Luxury bedroom"
                className="w-full h-[140px] lg:h-[160px] object-cover"
              />
            </motion.div>

            {/* Review Cards */}
            {reviews.map((review, index) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.15 }}
                className={`absolute ${review.position} bg-background rounded-lg shadow-elegant p-3 flex items-center gap-2`}
              >
                <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-xs">👤</span>
                </div>
                <div>
                  <p className="text-xs font-medium">{review.name}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-primary text-xs">★</span>
                    <span className="text-xs text-muted-foreground">{review.rating}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyStaySection;
