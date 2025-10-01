import React from "react";
import ContactCard from "./ContactCard";
import { MapPin, Phone, Clock, ArrowRight } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Contact Us</h2>
          <p className="text-gray-600">
            Get in touch for reservations or inquiries
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <ContactCard
            icon={MapPin}
            title="Location"
            info="123 Garden Street, Food District, City 400001"
          />
          <ContactCard icon={Phone} title="Phone" info="+91 98765 43210" />
          <ContactCard
            icon={Clock}
            title="Hours"
            info="Mon-Sun: 11:00 AM - 11:00 PM"
          />
        </div>

        <div className="bg-gray-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Make a Reservation
          </h3>
          <div className="max-w-md mx-auto">
            <div className="grid grid-cols-1 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <input
                type="date"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                <option>Select Time</option>
                <option>12:00 PM</option>
                <option>1:00 PM</option>
                <option>7:00 PM</option>
                <option>8:00 PM</option>
              </select>
              <input
                type="number"
                placeholder="Number of Guests"
                min="1"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <button
                onClick={() => alert("Reservation request submitted!")}
                className="w-full bg-orange-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-700 transition-colors flex items-center justify-center"
              >
                Book Table
                <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
