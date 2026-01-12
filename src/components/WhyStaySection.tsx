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
  { name: "Emily Fisher", rating: "4.5", position: "-top-8 right-36" },
  { name: "Albert Flores", rating: "4.2", position: "top-10 -left-20" },
  { name: "Devon Lane", rating: "4.8", position: "-bottom-6 right-36" },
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
          <h2 className="section-title mb-4 font-['Inter'] font-bold">
            Why You Should <span className="text-primary">Stay Here</span>
          </h2>
          <p className="section-subtitle mx-auto">
            We offer more than just accommodation - we offer an experience that will make your stay truly memorable.
          </p>
        </motion.div>

        {/* Content Grid */}
        <div ref={ref} className="grid lg:grid-cols-2 gap-12 lg:gap-60 items-center">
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
                  <span className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white text-xl font-medium transition-all duration-300">
                    {benefit.number}
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors font-['Inter']">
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
            className="relative w-full max-w-[80%] mx-16 2xl:max-w-none 2xl:mx-0"
          >
            {/* Main Image */}
            <div className="rounded-none overflow-hidden shadow-elegant-lg">
              <img
                src={roomSuite}
                alt="Luxury suite"
                className="w-full h-[250px] 2xl:h-[500px] object-cover"
              />
            </div>

            {/* Overlapping Image */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 }}
              className="absolute top-1/3 -translate-y-1/2 -left-6 2xl:-left-40 w-[100px] 2xl:w-[360px] rounded-none overflow-hidden shadow-elegant-xl border-background"
            >
              <img
                src={roomBedroom}
                alt="Luxury bedroom"
                className="w-full h-[80px] 2xl:h-[200px] object-cover"
              />
            </motion.div>

            {/* Review Cards */}
            {reviews.map((review, index) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.6 + index * 0.15 }}
                className={`absolute ${review.position.replace('left-0', 'left-1 sm:left-2 md:left-4 lg:left-0').replace('right-0', 'right-1 sm:right-2 md:right-4 lg:right-0')} bg-background rounded-lg shadow-elegant p-2 2xl:p-3 flex items-center gap-2 w-[120px] 2xl:w-[160px]`}
              >
                <div className="w-6 h-6 2xl:w-8 2xl:h-8 rounded-full overflow-hidden flex-shrink-0">
                  <img 
                    src={`https://i.pravatar.cc/80?img=${index + 10}`} 
                    alt={review.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = `https://randomuser.me/api/portraits/${['men', 'women'][index % 2]}/${index + 10}.jpg`;
                    }}
                  />
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs font-bold truncate">{review.name}</p>
                  <div className="flex items-center gap-1">
                    <span className="text-muted-foreground text-[8px] sm:text-xs">Rating</span>
                    <span className="text-[10px] sm:text-xs text-primary">{review.rating}</span>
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
