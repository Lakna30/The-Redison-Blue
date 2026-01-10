import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Utensils, HeartHandshake, Car, Wifi, Coffee, Dumbbell, Wine, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageHero } from '../components/shared/PageHero';
import { AnimatedSection } from '../components/shared/AnimatedSection';
import { SectionHeader } from '../components/shared/SectionHeader';
import { Button } from '@/components/ui/button';

import heroImage from '@/assets/hero-suite.jpg';
import restaurant from '@/assets/restaurant.jpg';
import spa from '@/assets/spa.jpg';
import lounge from '@/assets/lounge.jpg';

const mainServices = [
  {
    icon: Utensils,
    title: 'Fine Dining Restaurant',
    description: 'Experience culinary excellence with our award-winning chefs. From local delicacies to international cuisine, every dish is a masterpiece crafted with the finest ingredients.',
    image: restaurant,
    features: ['Private dining rooms', '24/7 room service', 'Dietary accommodations', 'Sommelier service'],
  },
  {
    icon: HeartHandshake,
    title: 'Spa & Wellness Center',
    description: 'Rejuvenate your body and mind in our world-class spa. Enjoy a range of treatments from traditional massages to modern wellness therapies.',
    image: spa,
    features: ['Full-body treatments', 'Sauna & steam room', 'Yoga sessions', 'Beauty salon'],
  },
  {
    icon: Wine,
    title: 'Lounge Bar',
    description: 'Unwind in our sophisticated lounge bar. Enjoy handcrafted cocktails, premium spirits, and live entertainment in an elegant ambiance.',
    image: lounge,
    features: ['Premium cocktails', 'Live music', 'Cigar lounge', 'Private events'],
  },
];

const additionalServices = [
  { icon: Car, title: 'Airport Transfer', description: 'Luxury car service to and from the airport with professional chauffeurs.' },
  { icon: Wifi, title: 'High-Speed WiFi', description: 'Complimentary high-speed internet throughout the hotel.' },
  { icon: Coffee, title: 'Room Service', description: '24/7 in-room dining with an extensive menu selection.' },
  { icon: Dumbbell, title: 'Fitness Center', description: 'State-of-the-art gym with personal training available.' },
  { icon: ShoppingBag, title: 'Concierge Service', description: 'Personalized assistance for reservations, tours, and more.' },
  { icon: ShieldCheck, title: 'Housekeeping', description: 'Twice-daily cleaning and turndown service.' },
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        title="Our Services"
        subtitle="Exceptional Experiences"
        backgroundImage={heroImage}
      />

      {/* Main Services Section */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <SectionHeader
            title="Premium Services"
            highlightedWord="Premium"
            description="Discover our comprehensive range of services designed to make your stay exceptional."
          />

          <div className="mt-20 space-y-32">
            {mainServices.map((service, index) => (
              <AnimatedSection key={service.title}>
                <div className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8 }}
                      className="relative overflow-hidden rounded-lg"
                    >
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-[400px] lg:h-[500px] object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
                    </motion.div>
                  </div>

                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="feature-icon bg-transparent">
                        <service.icon size={28} className="text-primary" />
                      </div>
                      <h3 className="font-['Inter'] text-3xl md:text-4xl font-semibold">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="grid grid-cols-2 gap-4 mb-8">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                          <span className="text-foreground/80">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Button variant="hero" size="lg">
                      Learn More <ArrowRight size={18} />
                    </Button>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Grid */}
      <section className="section-padding bg-charcoal">
        <div className="luxury-container">
          <SectionHeader
            title="Additional Amenities"
            highlightedWord="Amenities"
            description="Every detail is designed to enhance your comfort and convenience."
          />

          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                  className="bg-card rounded-lg p-8 border border-border hover:border-primary/50 transition-all h-full"
                >
                  <div className="feature-icon mb-6">
                    <service.icon size={24} />
                  </div>
                  <h3 className="font-['Inter'] text-xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={spa}
            alt="Spa"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/90" />
        </div>

        <div className="relative z-10 luxury-container text-center">
          <AnimatedSection>
            <h2 className="font-['Inter'] text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
              Ready to Experience <span className="text-primary">Luxury</span>?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-lg">
              Book your stay today and discover why The Redson Blue is the preferred choice for discerning travelers.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="xl" asChild>
                <Link to="/rooms">View Rooms</Link>
              </Button>
              <Button variant="heroOutline" size="xl" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    <Footer />
    </div>
  );
};

export default Services;