import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

const navLinks = [
  { name: "Home", href: "/home" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Rooms", href: "/rooms" },
  { name: "Contact", href: "/contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile menu when a link is clicked
  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isMenuOpen || isScrolled ? 'bg-background/95 backdrop-blur-sm shadow-lg' : 'bg-transparent backdrop-blur-0'}`}>
      <div className="section-container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <Link to="/home" className="flex items-center gap-2">
            <div className="flex gap-0.5">
              <div className="w-2 h-2 bg-primary rounded-sm" />
              <div className="w-2 h-2 bg-primary rounded-sm" />
            </div>
            <span className="font-heading text-lg font-semibold text-white">
              The<br />
              <span className="text-xl font-bold text-white">Redison Blue</span>
            </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden 2xl:flex items-center gap-8">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`text-md font-medium transition-colors relative group ${
                  location.pathname === link.href ? 'text-primary' : 'text-white hover:text-primary'
                }`}
              >
                <Link 
                  to={link.href} 
                  onClick={closeMenu}
                  className="block w-full h-full"
                >
                  {link.name}
                  <span className={`absolute -bottom-1 left-0 h-0.5 bg-primary transition-all duration-300 ${
                    location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`} />
                </Link>
              </motion.div>
            ))}
          </nav>

          {/* Book Now Button */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="hidden 2xl:block"
          >
            <Button variant="hero" size="lg">
              Book Now
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <button
            className="2xl:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} className="text-white" /> : <Menu size={24} className="text-white" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="2xl:hidden bg-dark border-t border-dark-lighter"
          >
            <nav className="section-container py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium py-2 transition-colors block ${
                    location.pathname === link.href ? 'text-primary' : 'text-white hover:text-primary'
                  }`}
                  onClick={closeMenu}
                >
                  {link.name}
                </Link>
              ))}
              <Button variant="hero" className="mt-2">
                Book Now
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
