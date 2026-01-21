import haircut1 from "@/assets/haircut-1.jpeg";
import haircut2 from "@/assets/haircut-2.jpeg";
import shopInterior from "@/assets/shop-interior.jpeg";

const Gallery = () => {
  const images = [
    { src: haircut1, alt: "Professional fade haircut" },
    { src: shopInterior, alt: "RJA Cuts barber shop interior" },
    { src: haircut2, alt: "Clean precision cut" },
  ];

  return (
    <section id="gallery" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 opacity-0 animate-fade-in-up">
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">
            Our Work
          </span>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
            Style Gallery
          </h2>
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            See the quality and precision that defines every cut at RJA Cuts
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden opacity-0 animate-fade-in-up card-hover"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
