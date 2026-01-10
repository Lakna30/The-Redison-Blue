import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Users, Clock, Star, Target, Heart, Shield, ArrowRight } from 'lucide-react';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageHero } from '../components/shared/PageHero';
import { AnimatedSection } from '../components/shared/AnimatedSection';
import { SectionHeader } from '../components/shared/SectionHeader';
import { Button } from '../components/ui/button';

import heroImage from '@/assets/hero-suite.jpg';
import restaurant from '@/assets/restaurant.jpg';
import lounge from '@/assets/lounge.jpg';

const stats = [
  { number: '25+', label: 'Years of Excellence' },
  { number: '5000+', label: 'Happy Guests' },
  { number: '24/7', label: 'Customer Support' },
  { number: '4.8', label: 'Average Rating' },
];

const values = [
  {
    icon: Target,
    title: 'Excellence',
    description: 'We strive for perfection in every detail, from the thread count of our linens to the warmth of our welcome.',
  },
  {
    icon: Heart,
    title: 'Hospitality',
    description: 'Genuine care for our guests is at the heart of everything we do. Your comfort is our priority.',
  },
  {
    icon: Shield,
    title: 'Trust',
    description: 'We build lasting relationships through transparency, integrity, and consistent quality.',
  },
];

const timeline = [
  { year: '1998', title: 'The Beginning', description: 'The Redson Blue was established with a vision to redefine luxury hospitality.' },
  { year: '2005', title: 'First Expansion', description: 'Added the spa wing and expanded our dining facilities to include the award-winning restaurant.' },
  { year: '2012', title: 'International Recognition', description: 'Received our first Five-Star rating and international hospitality awards.' },
  { year: '2020', title: 'Modern Era', description: 'Complete renovation blending timeless elegance with contemporary luxury.' },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        title="About Us"
        subtitle="Our Story"
        backgroundImage={heroImage}
      />

      {/* Story Section */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
                Our Story
              </p>
              <h2 className="font-['Inter'] text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
                A Legacy of <span className="text-primary">Luxury</span>
              </h2>
              <p className="text-muted-foreground mb-6 leading-relaxed text-lg">
                For over two decades, The Redson Blue has been a sanctuary of elegance and sophistication. 
                What began as a vision to create an exceptional hospitality experience has blossomed into 
                one of the most prestigious addresses in the city.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Our commitment to excellence extends beyond luxurious accommodations. We believe in creating 
                moments that become cherished memories, offering personalized service that anticipates your 
                every need, and maintaining an environment where every detail speaks of quality and care.
              </p>
              <Button variant="hero" size="lg" asChild>
                <Link to="/rooms">Explore Our Rooms</Link>
              </Button>
            </AnimatedSection>

            <AnimatedSection direction="right">
              <div className="relative">
                <img
                  src={restaurant}
                  alt="Our Restaurant"
                  className="rounded-lg w-full h-[500px] object-cover"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute -bottom-8 -left-8 bg-primary text-primary-foreground rounded-lg p-6 shadow-xl"
                >
                  <p className="font-['Inter'] text-4xl font-bold">25+</p>
                  <p className="text-sm">Years of Excellence</p>
                </motion.div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-charcoal">
        <div className="luxury-container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -5 }}
                  className="text-center"
                >
                  <p className="font-['Inter'] text-4xl md:text-5xl font-bold text-foreground mb-2">
                    {stat.number}
                  </p>
                  <p className="text-muted-foreground">{stat.label}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <SectionHeader
            title="Our Core Values"
            highlightedWord="Values"
            description="The principles that guide us in delivering exceptional experiences."
          />

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="text-center p-8 rounded-lg bg-card border border-border hover:border-primary/50 transition-all"
                >
                  <div className="feature-icon mx-auto mb-6">
                    <value.icon size={28} />
                  </div>
                  <h3 className="font-['Inter'] text-2xl font-semibold mb-4">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding bg-charcoal">
        <div className="luxury-container">
          <SectionHeader
            title="Our Journey"
            highlightedWord="Journey"
            description="Milestones that have shaped our legacy."
          />

          <div className="mt-16 relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-border hidden lg:block" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <AnimatedSection key={item.year} delay={index * 0.1}>
                  <div className={`flex flex-col lg:flex-row gap-8 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`flex-1 ${index % 2 === 1 ? 'lg:text-left' : 'lg:text-right'}`}>
                      <span className="text-primary font-['Inter'] text-2xl font-bold">{item.year}</span>
                      <h3 className="font-['Inter'] text-xl font-semibold mt-2 mb-3">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                    <div className="relative z-10">
                      <div className="w-4 h-4 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1 hidden lg:block" />
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team/Image Section */}
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={lounge}
            alt="Our Lounge"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="relative z-10 luxury-container">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatedSection>
              <p className="text-primary text-sm font-medium tracking-widest uppercase mb-4">
                Our Promise
              </p>
              <h2 className="font-['Inter'] text-3xl md:text-4xl lg:text-5xl font-semibold mb-6">
                Creating Memories That Last a Lifetime
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Every stay at The Redson Blue is an opportunity to experience the extraordinary. 
                Our dedicated team ensures that from the moment you arrive until your departure, 
                every aspect of your visit exceeds expectations.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Button variant="hero" size="xl" asChild>
                  <Link to="/contact">Get in Touch</Link>
                </Button>
                <Button variant="heroOutline" size="xl" asChild>
                  <Link to="/services">
                    Our Services <ArrowRight size={18} />
                  </Link>
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;