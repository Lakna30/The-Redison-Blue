import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { PageHero } from '@/components/shared/PageHero';
import { AnimatedSection } from '@/components/shared/AnimatedSection';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

import heroImage from '@/assets/hero-suite.jpg';
import lounge from '@/assets/lounge.jpg';
import mapLocation from '@/assets/map-location.png';

const contactInfo = [
  {
    icon: MapPin,
    title: 'Our Location',
    details: ['123 Luxury Avenue', 'Downtown District', 'New York, NY 10001'],
  },
  {
    icon: Phone,
    title: 'Phone Numbers',
    details: ['+1 (555) 123-4567', '+1 (555) 987-6543'],
  },
  {
    icon: Mail,
    title: 'Email Address',
    details: ['reservations@redsonblue.com', 'info@redsonblue.com'],
  },
  {
    icon: Clock,
    title: 'Working Hours',
    details: ['Check-in: 3:00 PM', 'Check-out: 11:00 AM', '24/7 Front Desk'],
  },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    toast({
      title: 'Message Sent!',
      description: 'Thank you for contacting us. We will get back to you within 24 hours.',
    });

    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PageHero
        title="Contact Us"
        subtitle="Get in Touch"
        backgroundImage={heroImage}
      />

      {/* Contact Info Cards */}
      <section className="py-16 bg-charcoal">
        <div className="luxury-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <AnimatedSection key={info.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -8 }}
                  className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-all text-center h-full"
                >
                  <div className="feature-icon mx-auto mb-4">
                    <info.icon size={24} />
                  </div>
                  <h3 className="font-['Inter'] text-lg font-semibold mb-3">{info.title}</h3>
                  {info.details.map((detail, i) => (
                    <p key={i} className="text-muted-foreground text-sm">
                      {detail}
                    </p>
                  ))}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-background">
        <div className="luxury-container">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Form */}
            <AnimatedSection>
              <div className="bg-card rounded-lg p-8 border border-border">
                <h2 className="font-['Inter'] text-2xl font-semibold mb-6">Send us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Your Name</label>
                      <Input
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Email Address</label>
                      <Input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Phone Number</label>
                      <Input
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+1 (555) 123-4567"
                        className="bg-secondary border-border"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Subject</label>
                      <Input
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Reservation Inquiry"
                        required
                        className="bg-secondary border-border"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Message</label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help you..."
                      rows={6}
                      required
                      className="bg-secondary border-border resize-none"
                    />
                  </div>
                  <Button
                    type="submit"
                    variant="hero"
                    size="xl"
                    className="w-full"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message <Send size={18} />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </AnimatedSection>

            {/* Image & Quick Info */}
            <AnimatedSection direction="right">
              <div className="space-y-8">
                <div className="relative rounded-lg overflow-hidden">
                  <img
                    src={lounge}
                    alt="Our Lounge"
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>

                <div className="bg-card rounded-lg p-8 border border-border">
                  <h3 className="font-['Inter'] text-xl font-semibold mb-4">Quick Reservations</h3>
                  <p className="text-muted-foreground mb-6">
                    For immediate assistance with reservations, our dedicated team is available 24/7.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="feature-icon">
                        <Phone size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Call us directly</p>
                        <p className="font-semibold">+1 (555) 123-4567</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="feature-icon">
                        <Mail size={20} />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email reservations</p>
                        <p className="font-semibold">reservations@redsonblue.com</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="relative">
        <div className="relative h-[500px] overflow-hidden">
          <img
            src={mapLocation}
            alt="Hotel Location Map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <AnimatedSection>
              <div className="text-center bg-card/90 backdrop-blur-sm rounded-lg p-8 border border-border max-w-md mx-4">
                <MapPin size={48} className="mx-auto text-primary mb-4" />
                <h3 className="font-['Inter'] text-2xl font-semibold mb-2">Find Us on the Map</h3>
                <p className="text-muted-foreground mb-6">123 Luxury Avenue, Downtown District, New York, NY 10001</p>
                <Button variant="hero" size="lg">
                  Get Directions <ArrowRight size={18} />
                </Button>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ CTA */}
      <section className="section-padding bg-charcoal">
        <div className="luxury-container text-center">
          <AnimatedSection>
            <h2 className="font-['Inter'] text-3xl md:text-4xl font-semibold mb-6">
              Have More Questions?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8">
              Check out our frequently asked questions or connect with us on social media.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="hero" size="xl">
                View FAQs
              </Button>
              <Button variant="heroOutline" size="xl">
                Follow Us
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    <Footer />
    </div>
  );
};

export default Contact;