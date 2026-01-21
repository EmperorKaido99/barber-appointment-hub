import { useState } from "react";
import Header from "@/components/Header";
import ServiceCard from "@/components/ServiceCard";
import BookingModal from "@/components/BookingModal";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import barberHero from "@/assets/barber-hero.png";
import { Scissors, Clock, MapPin, Star, ArrowDown, Home } from "lucide-react";
import { useCuttingEffect } from "@/hooks/useCuttingEffect";

interface Service {
  name: string;
  description: string;
  price: string;
  duration: string;
  isPopular?: boolean;
}

const services: Service[] = [
  {
    name: "Pensioners",
    description: "Respectful grooming for our seniors. 9am-12pm only.",
    price: "R60",
    duration: "30 min",
  },
  {
    name: "Boys Under 12yr",
    description: "Sharpening up the next generation of gentlemen.",
    price: "R60",
    duration: "25 min",
  },
  {
    name: "Gents",
    description: "The standard signature cut. Precise tapering and detailed finishing.",
    price: "R100",
    duration: "35 min",
    isPopular: true,
  },
  {
    name: "Blade Cut",
    description: "Ultimate smoothness. Premium straight-razor finish.",
    price: "R150",
    duration: "45 min",
  },
  {
    name: "Express Head Massage",
    description: "Ultimate relaxation. Perfect add-on to any service.",
    price: "R40",
    duration: "15 min",
  },
];

const Index = () => {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const { createParticles } = useCuttingEffect();

  const handleBookService = (service: Service) => {
    setSelectedService(service);
    setIsBookingOpen(true);
  };

  const handleHeroBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    createParticles(e as unknown as React.MouseEvent<HTMLButtonElement>);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src={barberHero}
            alt="RJA Cuts Barber"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block text-accent text-sm font-semibold uppercase tracking-widest mb-4 opacity-0 animate-fade-in-up">
              Cape Town • Est. 2024
            </span>
            <h1 className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight opacity-0 animate-fade-in-up stagger-1">
              RJA Cuts
            </h1>
            <p className="text-xl md:text-2xl text-accent font-display italic mt-2 opacity-0 animate-fade-in-up stagger-2">
              The Look of a Gentleman
            </p>
            <p className="text-muted-foreground text-lg mt-6 max-w-lg opacity-0 animate-fade-in-up stagger-3">
              Experience premium grooming services with precision cuts and a relaxing atmosphere. Where every haircut is a masterpiece.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8 opacity-0 animate-fade-in-up stagger-4">
              <a
                href="#services"
                onClick={handleHeroBookClick}
                className="relative gradient-accent text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg uppercase tracking-wide btn-glow transition-all duration-300 hover:scale-105 active:scale-95 flex items-center justify-center gap-2 overflow-hidden cutting-effect"
              >
                <Scissors className="h-5 w-5" />
                <span className="relative z-10">Book Now</span>
              </a>
              <a
                href="#gallery"
                className="glass-effect text-foreground px-8 py-4 rounded-full font-semibold text-lg uppercase tracking-wide transition-all duration-300 hover:bg-white/10 hover:scale-105 flex items-center justify-center gap-2"
              >
                View Work
              </a>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 mt-12 opacity-0 animate-fade-in-up stagger-5">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-5 w-5 text-accent" />
                <span>5.0 Rating</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="h-5 w-5 text-accent" />
                <span>Mon-Sat Open</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-accent" />
                <span>Cape Town</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <a
            href="#services"
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
          >
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowDown className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-card/50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12 opacity-0 animate-fade-in-up">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">
              Premium Experience
            </span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2">
              Our Services
            </h2>
            <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
              From classic cuts to premium styling, we offer a range of services tailored to the modern gentleman.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ServiceCard
                key={service.name}
                {...service}
                onBook={() => handleBookService(service)}
                delay={index * 100}
              />
            ))}
          </div>

          {/* House Calls Banner */}
          <div className="mt-12 max-w-3xl mx-auto opacity-0 animate-fade-in-up" style={{ animationDelay: "600ms" }}>
            <div className="gradient-card rounded-2xl p-6 md:p-8 border border-primary/30 shadow-glow">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-full gradient-accent flex items-center justify-center flex-shrink-0">
                  <Home className="h-8 w-8 text-primary-foreground" />
                </div>
                <div className="text-center md:text-left flex-1">
                  <h3 className="font-display text-2xl font-bold text-foreground">
                    House Calls Available
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    We bring the gentleman's experience to your doorstep. Perfect for groups, events, or executive convenience.
                  </p>
                  <p className="text-accent font-semibold mt-2 text-sm">
                    ✓ Available from 3+ heads at one address
                  </p>
                </div>
                <a
                  href="#contact"
                  className="glass-effect text-foreground px-6 py-3 rounded-full font-semibold uppercase tracking-wide transition-all duration-300 hover:bg-white/10 flex-shrink-0"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <Gallery />

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        service={selectedService}
      />
    </div>
  );
};

export default Index;
