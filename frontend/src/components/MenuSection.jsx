// Menu Section Component
import MenuCard from "./MenuCard";

const MenuSection = () => {
  const menuItems = [
    {
      title: "Tandoori Platter",
      description: "Assorted grilled meats and vegetables with mint chutney",
      price: "450",
      category: "Main Course",
    },
    {
      title: "Butter Chicken",
      description: "Creamy tomato-based curry with tender chicken pieces",
      price: "380",
      category: "Main Course",
    },
    {
      title: "Paneer Tikka Masala",
      description: "Cottage cheese in rich, aromatic gravy",
      price: "320",
      category: "Vegetarian",
    },
    {
      title: "Biryani Special",
      description: "Fragrant basmati rice with choice of chicken or mutton",
      price: "420",
      category: "Rice & Biryani",
    },
    {
      title: "Fresh Garden Salad",
      description: "Seasonal vegetables with house dressing",
      price: "180",
      category: "Appetizer",
    },
    {
      title: "Kulfi Ice Cream",
      description: "Traditional Indian ice cream with cardamom and pistachios",
      price: "120",
      category: "Dessert",
    },
  ];

  return (
    <section id="menu" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Menu</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover our carefully curated selection of dishes, each prepared
            with love and the finest ingredients
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {menuItems.map((item, index) => (
            <MenuCard key={index} {...item} />
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="bg-orange-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-orange-700 transition-colors">
            View Full Menu
          </button>
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
