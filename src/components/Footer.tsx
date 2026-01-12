import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Twitter, Facebook, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const quickLinks = [
  { name: "Home", path: "/home" },
  { name: "Services", path: "/services" },
  { name: "About Us", path: "/about" },
  { name: "Contact", path: "/contact" }
];
const usefulLinks = ["Privacy policy", "Terms", "FAQ", "Blogs"];

const Footer = () => {
  return (
    <footer id="contact" className="bg-dark text-primary-foreground py-16">
      <div className="section-container">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-12 mb-12">
          {/* Quick Links - Order 2 on mobile, default on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="order-2 lg:order-none lg:pr-8 text-left"
          >
            <h4 className="font-semibold mb-4 text-primary font-['Inter']">Quick link</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li>
                  <Link
                    to={link.path}
                    className="text-primary-foreground/60 text-sm hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
          
          {/* Newsletter Section - Order 1 on mobile, default on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-2 lg:col-span-1 order-1 lg:order-none lg:px-0 text-center"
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

          {/* Useful Links - Order 3 on mobile, default on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="order-2 lg:order-none lg:pl-8 text-right"
          >
            <h4 className="font-semibold mb-4 text-primary font-['Inter']">Useful</h4>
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
        </div>

        {/* Copyright and Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-primary-foreground/10"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  <div className="w-2 h-2 bg-primary rounded-sm" />
                  <div className="w-2 h-2 bg-primary rounded-sm" />
                </div>
                <span className="font-heading text-lg font-semibold whitespace-nowrap">
                  The Redison Blue
                </span>
              </div>
            </motion.div>
            
            {/* Copyright - Centered */}
            <div className="order-first sm:order-none">
              <p className="text-primary-foreground/40 text-xs text-center sm:text-left">
                Copyright &copy; {new Date().getFullYear()} Staybnb - All rights reserved
              </p>
            </div>
            
            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex gap-4 flex-shrink-0"
            >
              {[
                { icon: <Twitter className="w-4 h-4" />, href: "#" },
                { icon: <Facebook className="w-4 h-4" />, href: "#" },
                { icon: <Instagram className="w-4 h-4" />, href: "#" }
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  className="w-10 h-10 bg-dark-section rounded-full flex items-center justify-center hover:bg-primary transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
