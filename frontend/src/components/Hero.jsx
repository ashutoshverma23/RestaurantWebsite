const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white py-20"
    >
      <div className="absolute inset-0 bg-black opacity-20"></div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
            Adipoo Open Air Restaurant
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Experience culinary excellence under the open sky
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors">
              View Menu
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-full font-semibold hover:bg-white hover:text-orange-600 transition-colors">
              Make Reservation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
