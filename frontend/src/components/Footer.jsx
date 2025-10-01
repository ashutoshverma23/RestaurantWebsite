import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  ChefHat,
  Facebook,
  Instagram,
  Twitter,
} from "lucide-react";

const Footer = () => {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  // Hover animation for navigation links with explicit colors
  const linkHoverVariants = {
    hover: {
      color: "#ea580c", // orange-600 in hex
      x: 5,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  // Social media icon hover animations with explicit colors
  const socialIconVariants = {
    hover: {
      color: "#ea580c", // orange-600 in hex
      scale: 1.2,
      rotate: 5,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
    tap: {
      scale: 0.9,
    },
  };

  // Contact info item animations
  const contactItemVariants = {
    hover: {
      x: 5,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  // Contact icon hover variants
  const contactIconVariants = {
    hover: {
      color: "#ea580c", // orange-600 in hex
      scale: 1.2,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  return (
    <footer className="bg-gray-800 text-white py-12 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Company Info Section */}
          <motion.div variants={itemVariants}>
            <motion.div
              className="flex items-center space-x-2 mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
              >
                <ChefHat className="h-8 w-8 text-orange-600" />
              </motion.div>
              <h3 className="text-2xl font-bold">Adipoo</h3>
            </motion.div>

            <motion.p
              className="text-gray-400 mb-4"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              Experience the finest open-air dining with authentic flavors and
              warm hospitality.
            </motion.p>

            <div className="flex space-x-4">
              <motion.div
                variants={socialIconVariants}
                whileHover="hover"
                whileTap="tap"
                initial={{ color: "#9ca3af" }} // gray-400 in hex
              >
                <Facebook className="h-6 w-6 cursor-pointer" />
              </motion.div>
              <motion.div
                variants={socialIconVariants}
                whileHover="hover"
                whileTap="tap"
                initial={{ color: "#9ca3af" }} // gray-400 in hex
              >
                <Instagram className="h-6 w-6 cursor-pointer" />
              </motion.div>
              <motion.div
                variants={socialIconVariants}
                whileHover="hover"
                whileTap="tap"
                initial={{ color: "#9ca3af" }} // gray-400 in hex
              >
                <Twitter className="h-6 w-6 cursor-pointer" />
              </motion.div>
            </div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div variants={itemVariants}>
            <motion.h4
              className="text-lg font-bold mb-4"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              Quick Links
            </motion.h4>
            <ul className="space-y-2">
              {[
                { href: "#home", text: "Home" },
                { href: "#about", text: "About" },
                { href: "#menu", text: "Menu" },
                { href: "#contact", text: "Contact" },
              ].map((link, index) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1 + 0.2,
                  }}
                >
                  <motion.a
                    href={link.href}
                    className="block cursor-pointer"
                    variants={linkHoverVariants}
                    whileHover="hover"
                    initial={{ color: "#9ca3af" }} // gray-400 in hex
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector(link.href)?.scrollIntoView({
                        behavior: "smooth",
                        block: "start",
                      });
                    }}
                  >
                    {link.text}
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info Section */}
          <motion.div variants={itemVariants}>
            <motion.h4
              className="text-lg font-bold mb-4"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              Contact Info
            </motion.h4>
            <div className="space-y-2">
              {[
                { icon: MapPin, text: "123 Garden Street, City" },
                { icon: Phone, text: "+91 98765 43210" },
                { icon: Mail, text: "info@adipoo.com" },
              ].map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <motion.div
                    key={index}
                    className="flex items-center space-x-2"
                    variants={contactItemVariants}
                    whileHover="hover"
                    initial={{ opacity: 0, x: 20, color: "#9ca3af" }} // gray-400 in hex
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1 + 0.3,
                    }}
                  >
                    <motion.div
                      variants={contactIconVariants}
                      whileHover="hover"
                      initial={{ color: "#9ca3af" }} // gray-400 in hex
                    >
                      <IconComponent className="h-4 w-4" />
                    </motion.div>
                    <span>{item.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>

        {/* Copyright Section */}
        <motion.div
          className="border-t border-gray-700 mt-8 pt-8 text-center"
          initial={{ opacity: 0, y: 20, color: "#9ca3af" }} // gray-400 in hex
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.p
            whileHover={{
              scale: 1.02,
              color: "#d1d5db", // gray-300 in hex
            }}
            transition={{ duration: 0.3 }}
          >
            &copy; 2025 Adipoo Open Air Restaurant. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
