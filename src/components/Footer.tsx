import { motion } from "framer-motion";
import { Button } from "./ui/button";

const quickLinks = ["Home", "Services", "About Us", "Contact"];
const usefulLinks = ["Privacy policy", "Terms", "FAQ", "Blogs"];

const Footer = () => {
  return (
    <footer id="contact" className="bg-dark text-primary-foreground py-16">
      <div className="section-container">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 pb-12 border-b border-primary-foreground/10"
        >
          <h3 className="font-heading text-2xl mb-4">Get in Touch</h3>
          <p className="text-primary-foreground/60 text-sm mb-6 max-w-md mx-auto">
            Subscribe to our newsletter for exclusive offers, travel tips, and updates on our latest amenities.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email here"
              className="flex-1 px-4 py-3 bg-dark-section rounded-lg text-sm placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <Button variant="hero">Subscribe</Button>
          </div>
        </motion.div>

        {/* Footer Links */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-0.5">
                <div className="w-2 h-2 bg-primary rounded-sm" />
                <div className="w-2 h-2 bg-primary rounded-sm" />
              </div>
              <span className="font-heading text-lg font-semibold">
                The Redson Blue
              </span>
            </div>
            <p className="text-primary-foreground/60 text-sm">
              Luxury redefined. Experience the finest hospitality.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-semibold mb-4 text-primary">Quick link</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "")}`}
                    className="text-primary-foreground/60 text-sm hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Useful Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-semibold mb-4 text-primary">Useful</h4>
            <ul className="space-y-2">
              {usefulLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-primary-foreground/60 text-sm hover:text-primary transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex lg:justify-end items-start"
          >
            <div className="flex gap-4">
              {["𝕏", "📘", "📷"].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-dark-section rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                >
                  <span className="text-sm">{icon}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4"
        >
          <div className="flex items-center gap-2 text-sm text-primary-foreground/60">
            <span className="text-primary">🏨</span>
            <span>Staybnb</span>
          </div>
          <p className="text-primary-foreground/40 text-xs">
            Copyright © 2025 Staybnb - All rights reserved
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
