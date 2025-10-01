import React from "react";
import { ChefHat, Utensils, Users } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            About Adipoo
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Where tradition meets innovation in an enchanting open-air setting
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Story</h3>
            <p className="text-gray-600 mb-6">
              Adipoo Open Air Restaurant brings you an authentic dining
              experience surrounded by nature's beauty. Our chefs craft each
              dish with passion, using the finest local ingredients to create
              unforgettable flavors that celebrate both traditional and
              contemporary cuisine.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <Users className="h-12 w-12 text-orange-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-800">Family Friendly</h4>
                <p className="text-sm text-gray-600">Perfect for all ages</p>
              </div>
              <div className="text-center">
                <Utensils className="h-12 w-12 text-orange-600 mx-auto mb-2" />
                <h4 className="font-bold text-gray-800">Fresh Cuisine</h4>
                <p className="text-sm text-gray-600">Made to order daily</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-400 to-red-500 rounded-lg h-96 flex items-center justify-center">
            <div className="text-white text-center">
              <ChefHat className="h-24 w-24 mx-auto mb-4" />
              <p className="text-lg">Beautiful Open Air Dining</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
