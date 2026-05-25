import { useState } from "react";
import Header from "@/components/Header";
import ServiceCard from "@/components/ServiceCard";
import BookingModal from "@/components/BookingModal";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import AnimatedText from "@/components/AnimatedText";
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
    name: "Eid Mubaraak Special",
    description: "Celebrate Eid with our premium blade cut at a special price. Ultimate smoothness, straight-razor finish.",
    price: "R100",
    duration: "45 min",
    isPopular: true,
  },
  {
    name: "Pensioners",
    description: "Respectful grooming for our seniors. 9am-12pm only.",
    price: "R60",
    duration: "30 min",
  },
  {
    name: "Boys Under 12yr",
    description: "Sharpening up the next generation of gentlemen.",
    price: "R80",
    duration: "25 min",
  },
  {
    name: "Gents",
    description: "The standard signature cut. Precise tapering and detailed finishing.",
    price: "R100",
    duration: "35 min",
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
    <div className="min-h-screen bg-background overflow-x-hidden">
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
            <ScrollReveal animation="fade-up" delay={0.1}>
              <span className="inline-block text-accent text-sm font-semibold uppercase tracking-widest mb-4">
                Cape Town • Est. 2024
              </span>
            </ScrollReveal>
            
            <AnimatedText
              text="RJA Cuts"
              as="h1"
              className="font-display text-5xl md:text-7xl font-bold text-foreground leading-tight"
              animation="letters"
              staggerDelay={0.03}
            />
            
            <ScrollReveal animation="fade-up" delay={0.4}>
              <p className="text-xl md:text-2xl text-accent font-display italic mt-2">
                The Look of a Gentleman
              </p>
            </ScrollReveal>
            
            <ScrollReveal animation="fade-up" delay={0.5}>
              <p className="text-muted-foreground text-lg mt-6 max-w-lg">
                Experience premium grooming services with precision cuts and a relaxing atmosphere. Where every haircut is a masterpiece.
              </p>
            </ScrollReveal>

            {/* CTA Buttons */}
            <ScrollReveal animation="fade-up" delay={0.6}>
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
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
            </ScrollReveal>

            {/* Quick Stats */}
            <ScrollReveal animation="fade-up" delay={0.7}>
              <div className="flex flex-wrap gap-6 mt-12">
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
            </ScrollReveal>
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
      <section id="services" className="py-20 bg-card/50 overflow-hidden">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="text-center mb-12">
            <ScrollReveal animation="fade-down">
              <span className="text-accent text-sm font-semibold uppercase tracking-widest">
                Premium Experience
              </span>
            </ScrollReveal>
            <AnimatedText
              text="Our Services"
              as="h2"
              className="font-display text-4xl md:text-5xl font-bold text-foreground mt-2"
              animation="words"
              staggerDelay={0.15}
            />
            <ScrollReveal animation="blur-in" delay={0.3}>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                From classic cuts to premium styling, we offer a range of services tailored to the modern gentleman.
              </p>
            </ScrollReveal>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <ScrollReveal
                key={service.name}
                animation={index % 2 === 0 ? "fade-right" : "fade-left"}
                delay={index * 0.1}
              >
                <ServiceCard
                  {...service}
                  onBook={() => handleBookService(service)}
                  delay={0}
                />
              </ScrollReveal>
            ))}
          </div>

          {/* House Calls Banner */}
          <ScrollReveal animation="zoom-in" delay={0.2} className="mt-12 max-w-3xl mx-auto">
            <div className="gradient-card rounded-2xl p-6 md:p-8 border border-primary/30 shadow-glow">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-16 h-16 rounded-full gradient-accent flex items-center justify-center flex-shrink-0 animate-pulse-subtle">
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
                  className="glass-effect text-foreground px-6 py-3 rounded-full font-semibold uppercase tracking-wide transition-all duration-300 hover:bg-white/10 hover:scale-105 flex-shrink-0"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </ScrollReveal>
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
