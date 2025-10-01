const MenuCard = ({ title, description, price, category }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <span className="text-orange-600 font-bold text-lg">₹{price}</span>
      </div>
      <p className="text-gray-600 mb-3">{description}</p>
      <span className="inline-block bg-orange-100 text-orange-800 text-xs px-2 py-1 rounded-full">
        {category}
      </span>
    </div>
  );
};

export default MenuCard;
