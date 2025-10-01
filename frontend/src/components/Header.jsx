import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Star,
  Menu,
  X,
  ChefHat,
  Utensils,
  Users,
  Calendar,
  ArrowRight,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";

// Header Component
const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Animation variants for header entrance
  const headerVariants = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
        staggerChildren: 0.1,
      },
    },
  };

  // Logo animation variants
  const logoVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Navigation link hover variants
  const navLinkVariants = {
    hover: {
      color: "#ea580c", // orange-600 in hex
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  // Mobile menu variants
  const mobileMenuVariants = {
    hidden: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.05,
        staggerDirection: -1,
      },
    },
    visible: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.3,
        ease: "easeInOut",
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  // Mobile menu item variants
  const mobileItemVariants = {
    hidden: {
      opacity: 0,
      x: -20,
    },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  // Hamburger menu icon variants
  const hamburgerVariants = {
    hover: {
      scale: 1.1,
      rotate: 5,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.9,
    },
  };

  // Chef hat rotation variant
  const chefHatVariants = {
    hover: {
      rotate: 360,
      scale: 1.1,
      transition: {
        duration: 0.8,
        ease: "easeInOut",
      },
    },
  };

  // Logo container variants
  const logoContainerVariants = {
    hover: {
      x: 5,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const navigationLinks = [
    { href: "#home", text: "Home" },
    { href: "#about", text: "About" },
    { href: "#menu", text: "Menu" },
    { href: "#gallery", text: "Gallery" },
    { href: "#contact", text: "Contact" },
  ];

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setIsMenuOpen(false); // Close mobile menu after clicking
    }
  };

  return (
    <motion.header
      className="bg-white shadow-lg sticky top-0 z-50"
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo Section */}
          <motion.div
            className="flex items-center space-x-2"
            variants={logoContainerVariants}
            whileHover="hover"
          >
            <motion.div variants={chefHatVariants} whileHover="hover">
              <ChefHat className="h-8 w-8 text-orange-600" />
            </motion.div>
            <motion.h1
              className="text-2xl font-bold text-gray-800"
              variants={logoVariants}
            >
              Adipoo
            </motion.h1>
            <motion.span
              className="text-sm text-gray-600 hidden sm:block"
              variants={logoVariants}
              transition={{ delay: 0.2 }}
            >
              Open Air Restaurant
            </motion.span>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            {navigationLinks.map((link, index) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="cursor-pointer relative"
                variants={navLinkVariants}
                whileHover="hover"
                whileTap="tap"
                initial={{ color: "#374151", y: 0 }} // gray-700 in hex
                onClick={(e) => handleSmoothScroll(e, link.href)}
                style={{
                  position: "relative",
                }}
                animate={{
                  transition: { delay: index * 0.1 + 0.3 },
                }}
              >
                {link.text}
                <motion.div
                  className="absolute bottom-0 left-0 w-full h-0.5 bg-orange-600"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  style={{ originX: 0 }}
                />
              </motion.a>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
            variants={hamburgerVariants}
            whileHover="hover"
            whileTap="tap"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-6 w-6" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-6 w-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              className="md:hidden bg-white border-t py-4 overflow-hidden"
              variants={mobileMenuVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              <div className="flex flex-col space-y-4">
                {navigationLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="cursor-pointer block py-2 px-4 rounded-lg relative"
                    variants={mobileItemVariants}
                    whileHover={{
                      color: "#ea580c", // orange-600 in hex
                      x: 10,
                      backgroundColor: "#fff7ed", // orange-50 in hex
                      transition: { duration: 0.2 },
                    }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ color: "#374151" }} // gray-700 in hex
                    onClick={(e) => handleSmoothScroll(e, link.href)}
                  >
                    <motion.div
                      className="absolute left-0 top-0 bottom-0 w-1 bg-orange-600"
                      initial={{ scaleY: 0 }}
                      whileHover={{ scaleY: 1 }}
                      transition={{ duration: 0.2 }}
                      style={{ originY: 0.5 }}
                    />
                    {link.text}
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;
