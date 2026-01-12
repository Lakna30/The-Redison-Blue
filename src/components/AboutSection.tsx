import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "./ui/button";
import aboutRestaurant from "@/assets/about-restaurant.jpg";
import { Coffee, Leaf, BedDouble, Wine } from "lucide-react";

const services = [
  {
    icon: <Coffee className="w-5 h-5 text-white" />,
    title: "Restaurant Service",
    description: "Experience fine dining with our exquisite menu crafted by world-class chefs.",
  },
  {
    icon: <Leaf className="w-5 h-5 text-white" />,
    title: "SPA & Wellness",
    description: "Rejuvenate your senses with our luxurious spa treatments and wellness programs designed for ultimate relaxation.",
  },
  {
    icon: <BedDouble className="w-5 h-5 text-white" />,
    title: "The Best Room",
    description: "Experience unparalleled comfort in our meticulously designed rooms with premium amenities and stunning views.",
  },
  {
    icon: <Wine className="w-5 h-5 text-white" />,
    title: "Lounge Bar",
    description: "Relax in our sophisticated lounge bar with premium cocktails and live entertainment.",
  },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div className="relative">
      {/* Main About Section with full-width dark background */}
      <section id="about" className="relative bg-dark text-primary-foreground">
        <div className="section-container !py-0">
          <div className="grid lg:grid-cols-2 gap-20 items-stretch">
            {/* Left Content with padding */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              className="space-y-6 py-16 pr-8"
              ref={ref}
            >
              <h2 className="section-title font-['Inter']">
                <span className="relative">
                  <span className="relative inline-block">About</span>
                  <span className="absolute -bottom-2 left-0 w-32 h-1 bg-primary"></span>
                  <span> Us</span>
                </span>
              </h2>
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
              <Button variant="hero" size="lg" className="mt-4">
                Explore
              </Button>
            </motion.div>

            {/* Right Image Container */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="relative h-[400px] lg:h-[460px]"
            >
              <div className="h-full w-full overflow-hidden">
                <img
                  src={aboutRestaurant}
                  alt="Restaurant interior"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Services Cards - Overlapping */}
              <div className="grid grid-cols-2 gap-4 -mt-20 relative z-10 px-4 right-0 2xl:right-36 w-full md:w-auto mx-auto md:mx-0">
                {services.slice(0, 4).map((service, index) => (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="bg-white rounded-xl p-3 2xl:p-4 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="w-10 h-10 bg-primary flex items-center justify-center mb-3"
                      style={{
                        clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)'
                      }}>
                      {service.icon}
                    </div>
                    <h3 className="font-semibold text-sm mb-1 text-black font-['Inter']">{service.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">
                      {service.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rating Section with White Background */}
      <section className="bg-white py-8 lg:py-12 mt-60 lg:mt-0">
        <div className="section-container">
            <div className="max-w-xs mx-auto md:mx-0">
            <p className="font-heading font-bold text-xl text-gray-900 mb-2">Classic Room and <br/> Interior</p>
            <div className="flex items-center gap-1 mb-2">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-primary text-lg">★</span>
              ))}
            </div>
            <p className="text-gray-600 text-sm mb-10">Excellent, 5000+ reviews</p>
            <div className="flex items-center mb-2">
              <div className="flex -space-x-3 justify-center lg:justify-start">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div 
                    key={i}
                    className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center overflow-hidden"
                  >
                    <img
                      src={`https://i.pravatar.cc/100?img=${30 + i}`}
                      alt="User"
                      className="w-full h-full object-cover"
                      loading="lazy"
                      onError={(e) => {
                        // Fallback to a default avatar if image fails to load
                        e.currentTarget.src = 'https://www.gravatar.com/avatar/00000000000000000000000000000000?d=mp&f=y';
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-600">
              People successfully got this <br/> dream place
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutSection;
