import { useState } from "react";
import { Button } from "@/components/ui/button";
import weddingImage from "../assets/gallery/wedding-1.jpg";
import portraitImage from "../assets/gallery/portrait-1.jpg";
import natureImage from "../assets/gallery/nature-1.jpg";
import corporateImage from "../assets/gallery/corporate-1.jpg";

interface GalleryItem {
  id: number;
  src: string;
  alt: string;
  category: string;
  title: string;
}

const galleryItems: GalleryItem[] = [
  { id: 1, src: weddingImage, alt: "Wedding Photography", category: "wedding", title: "Elegant Wedding Ceremony" },
  { id: 2, src: portraitImage, alt: "Portrait Photography", category: "portrait", title: "Professional Portrait" },
  { id: 3, src: natureImage, alt: "Nature Photography", category: "nature", title: "Mountain Landscape" },
  { id: 4, src: corporateImage, alt: "Corporate Photography", category: "corporate", title: "Business Team" },
  // Duplicate for grid layout
  { id: 5, src: weddingImage, alt: "Wedding Photography", category: "wedding", title: "Reception Moments" },
  { id: 6, src: portraitImage, alt: "Portrait Photography", category: "portrait", title: "Creative Portrait" },
  { id: 7, src: natureImage, alt: "Nature Photography", category: "nature", title: "Sunset Vista" },
  { id: 8, src: corporateImage, alt: "Corporate Photography", category: "corporate", title: "Executive Session" },
];

const categories = [
  { name: "All", value: "all" },
  { name: "Weddings", value: "wedding" },
  { name: "Portraits", value: "portrait" },
  { name: "Nature", value: "nature" },
  { name: "Corporate", value: "corporate" },
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredItems = activeCategory === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="heading-lg mb-6">
            My <span className="text-primary">Portfolio</span>
          </h2>
          <p className="body-lg text-muted-foreground max-w-2xl mx-auto">
            Explore a curated collection of my finest work, showcasing the art of capturing life's most precious moments.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
          {categories.map((category) => (
            <Button
              key={category.value}
              variant={activeCategory === category.value ? "default" : "outline"}
              onClick={() => setActiveCategory(category.value)}
              className={`${
                activeCategory === category.value 
                  ? "btn-luxury" 
                  : "border-border hover:border-primary hover:text-primary"
              } transition-all duration-300`}
            >
              {category.name}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              className="gallery-item aspect-[4/5] animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => setSelectedImage(item)}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <h4 className="font-playfair font-medium">{item.title}</h4>
                <p className="text-sm text-gray-300 capitalize">{item.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-full object-contain"
              />
              <button
                className="absolute top-4 right-4 text-white hover:text-primary transition-colors duration-300"
                onClick={() => setSelectedImage(null)}
              >
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;