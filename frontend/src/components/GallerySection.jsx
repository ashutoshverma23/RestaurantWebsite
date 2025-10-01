// Gallery Component
const GallerySection = () => {
  const galleryImages = [
    { id: 1, alt: "Open air dining setup" },
    { id: 2, alt: "Delicious food presentation" },
    { id: 3, alt: "Restaurant ambiance" },
    { id: 4, alt: "Chef preparing food" },
    { id: 5, alt: "Happy customers" },
    { id: 6, alt: "Evening atmosphere" },
  ];

  return (
    <section id="gallery" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Gallery</h2>
          <p className="text-gray-600">
            Experience the ambiance and delicious food that awaits you
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image) => (
            <div
              key={image.id}
              className="bg-gradient-to-br from-orange-200 to-red-300 rounded-lg h-48 flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
            >
              <div className="text-center text-gray-700">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-2">
                  <span className="text-2xl">🍽️</span>
                </div>
                <p className="text-sm">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
