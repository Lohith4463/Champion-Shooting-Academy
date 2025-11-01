
import React from 'react';

const galleryImages = [
  "/images/WhatsApp Image 2025-10-30 at 6.14.40 PM.jpeg",
  "/images/WhatsApp Image 2025-10-30 at 6.22.10 PM.jpeg",
  "/images/WhatsApp Image 2025-10-30 at 6.22.11 PM (1).jpeg",
  "/images/WhatsApp Image 2025-10-30 at 6.22.11 PM (2) copy.jpeg",
  "/images/WhatsApp Image 2025-10-30 at 6.22.13 PM.jpeg",
];

const Gallery: React.FC = () => {
  return (
    <section id="gallery" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold uppercase text-amber-400">Glimpses of Glory</h2>
          <p className="text-lg text-gray-400 mt-2">Moments of focus, dedication, and achievement.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((src, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg group aspect-w-1 aspect-h-1">
              <img
                src={src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;