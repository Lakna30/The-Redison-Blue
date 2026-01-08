import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import roomView from "@/assets/room-view.jpg";
import roomSuite from "@/assets/room-suite.jpg";
import roomApartment from "@/assets/room-apartment.jpg";
import roomSmall from "@/assets/room-small.jpg";
import roomLuxury from "@/assets/room-luxury.jpg";
import roomMedium from "@/assets/room-medium.jpg";

const rooms = [
  { 
    image: roomView, 
    guests: "2 GUESTS", 
    name: "Room with View",
    size: "large"
  },
  { 
    image: roomSuite, 
    guests: "4 GUESTS", 
    name: "Suite Room",
    size: "tall"
  },
  { 
    image: roomApartment, 
    guests: "5 GUESTS", 
    name: "Appartment",
    size: "normal"
  },
  { 
    image: roomSmall, 
    guests: "1 GUESTS", 
    name: "Small Room",
    size: "normal"
  },
  { 
    image: roomLuxury, 
    guests: "3 GUESTS", 
    name: "Luxury Room",
    size: "normal"
  },
];

const RoomsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="rooms" className="py-16 lg:py-24">
      <div className="section-container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-muted-foreground text-sm mb-2">Our Room</p>
          <h2 className="section-title font-['Inter']">
            A World Of <span className="text-primary">Choice</span>
          </h2>
          <p className="section-subtitle mx-auto mt-4">
            Choose from our wide variety of rooms designed to meet every traveler's needs and preferences.
          </p>
        </motion.div>

        {/* Rooms Grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {rooms.map((room, index) => (
            <motion.div
              key={room.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.1 }}
              className={`group relative rounded-xl overflow-hidden cursor-pointer hover-lift ${
                index === 1 ? "sm:row-span-2" : ""
              }`}
            >
              <div className={`relative ${
                index === 1 ? "h-[300px] sm:h-full" : "h-[250px] lg:h-[280px]"
              }`}>
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/70 via-dark/20 to-transparent" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-primary-foreground/80 text-xs mb-1">{room.guests}</p>
                  <h3 className="text-primary-foreground font-heading text-lg font-semibold">
                    {room.name}
                  </h3>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
