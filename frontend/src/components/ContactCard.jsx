// Contact Info Card Component
import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";

const ContactCard = ({ icon: Icon, title, info }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition-shadow">
      <Icon className="h-12 w-12 text-orange-600 mx-auto mb-4" />
      <h3 className="text-xl font-bold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{info}</p>
    </div>
  );
};

export default ContactCard;
