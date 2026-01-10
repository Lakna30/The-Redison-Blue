import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Users, Wifi, Coffee, Tv, Bath, Wind, ArrowRight, Check } from 'lucide-react';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageHero } from '@/components/shared/PageHero';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Button } from '@/components/ui/button';

import heroImage from '@/assets/hero-suite.jpg';
import roomDeluxe from '@/assets/room-deluxe.jpg';
import roomSuite from '@/assets/room-suite.jpg';
import roomStandard from '@/assets/room-standard.jpg';
import roomApartment from '@/assets/room-apartment.jpg';

const rooms = [
  {
    id: 1,
    name: 'Standard Room',
    description: 'A cozy retreat with modern amenities, perfect for solo travelers or couples seeking comfort without compromise.',
    image: roomStandard,
    price: 150,
    guests: 2,
    size: '30 sqm',
    amenities: ['King Bed', 'Free WiFi', 'Smart TV', 'Mini Bar', 'Room Service'],
  },
  {
    id: 2,
    name: 'Deluxe Room',
    description: 'Spacious elegance with panoramic city views. Featuring premium furnishings and enhanced amenities.',
    image: roomDeluxe,
    price: 250,
    guests: 2,
    size: '45 sqm',
    amenities: ['King Bed', 'Free WiFi', 'Smart TV', 'Mini Bar', 'Room Service', 'Balcony'],
  },
  {
    id: 3,
    name: 'Executive Suite',
    description: 'Ultimate luxury with separate living and sleeping areas. Ideal for extended stays and business travelers.',
    image: roomSuite,
    price: 400,
    guests: 4,
    size: '75 sqm',
    amenities: ['King Bed', 'Free WiFi', 'Smart TV', 'Mini Bar', 'Room Service', 'Living Room', 'Jacuzzi'],
  },
  {
    id: 4,
    name: 'Presidential Apartment',
    description: 'The pinnacle of luxury. A fully-equipped apartment with stunning views and exclusive butler service.',
    image: roomApartment,
    price: 800,
    guests: 6,
    size: '150 sqm',
    amenities: ['King Bed', 'Free WiFi', 'Smart TV', 'Full Kitchen', 'Butler Service', 'Private Terrace', 'Spa Bath'],
  },
];

const amenityIcons: Record<string, React.ElementType> = {
  'Free WiFi': Wifi,
  'Mini Bar': Coffee,
  'Smart TV': Tv,
  'Jacuzzi': Bath,
  'Spa Bath': Bath,
  'Balcony': Wind,
};

const filterOptions = ['All', 'Standard', 'Deluxe', 'Suite', 'Apartment'];

const Rooms = () => {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [selectedRoom, setSelectedRoom] = useState<typeof rooms[0] | null>(null);

  const filteredRooms = selectedFilter === 'All'
    ? rooms
    : rooms.filter(room => room.name.toLowerCase().includes(selectedFilter.toLowerCase()));

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        title="Our Rooms"
        subtitle="Luxury Accommodations"
        backgroundImage={heroImage}
      />

      {/* Filter Section */}
      <section className="py-8 bg-charcoal border-b border-border">
        <div className="luxury-container">
          <div className="flex flex-wrap justify-center gap-4">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedFilter === filter
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-foreground/70 hover:bg-secondary/80 hover:text-foreground'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <SectionHeader
            title="Choose Your Perfect Room"
            highlightedWord="Perfect"
            description="Each room is designed to provide the ultimate comfort and luxury experience."
          />

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence mode="wait">
              {filteredRooms.map((room, index) => (
                <AnimatedSection key={room.id} delay={index * 0.1}>
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.4 }}
                    className="bg-card rounded-lg overflow-hidden border border-border hover:border-primary/50 transition-all group"
                  >
                    <div className="relative h-72 overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-4 py-2 rounded-full font-semibold">
                        ${room.price}<span className="text-sm font-normal">/night</span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-4 text-muted-foreground text-sm mb-3">
                        <span className="flex items-center gap-1">
                          <Users size={16} />
                          {room.guests} Guests
                        </span>
                        <span>{room.size}</span>
                      </div>
                      <h3 className="font-['Inter'] text-2xl font-semibold mb-3">{room.name}</h3>
                      <p className="text-muted-foreground mb-4 line-clamp-2">{room.description}</p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {room.amenities.slice(0, 4).map((amenity) => (
                          <span
                            key={amenity}
                            className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground"
                          >
                            {amenity}
                          </span>
                        ))}
                        {room.amenities.length > 4 && (
                          <span className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground">
                            +{room.amenities.length - 4} more
                          </span>
                        )}
                      </div>
                      <div className="flex gap-3">
                        <Button
                          variant="hero"
                          className="flex-1"
                          onClick={() => setSelectedRoom(room)}
                        >
                          View Details
                        </Button>
                        <Button variant="outline" className="flex-1">
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Room Detail Modal */}
      <AnimatePresence>
        {selectedRoom && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
            onClick={() => setSelectedRoom(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-border"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-80">
                <img
                  src={selectedRoom.image}
                  alt={selectedRoom.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedRoom(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:bg-background transition-colors"
                >
                  ✕
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className=" text-3xl font-semibold">{selectedRoom.name}</h2>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-primary">${selectedRoom.price}</span>
                    <span className="text-muted-foreground">/night</span>
                  </div>
                </div>
                <div className="flex items-center gap-6 text-muted-foreground mb-6">
                  <span className="flex items-center gap-2">
                    <Users size={18} />
                    {selectedRoom.guests} Guests
                  </span>
                  <span>{selectedRoom.size}</span>
                </div>
                <p className="text-foreground/80 text-lg mb-8 leading-relaxed">
                  {selectedRoom.description}
                </p>
                <h3 className="font-serif text-xl font-semibold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                  {selectedRoom.amenities.map((amenity) => (
                    <div key={amenity} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check size={14} className="text-primary" />
                      </div>
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Button variant="hero" size="xl" className="flex-1">
                    Book This Room
                  </Button>
                  <Button variant="outline" size="xl" asChild>
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="section-padding bg-charcoal">
        <div className="luxury-container text-center">
          <AnimatedSection>
            <h2 className="font-['Inter'] text-3xl md:text-4xl font-semibold mb-6">
              Need Help Choosing?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Our concierge team is available 24/7 to help you find the perfect room for your stay.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/contact">
                Contact Concierge <ArrowRight size={18} />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    <Footer />
    </div>
  );
};

export default Rooms;