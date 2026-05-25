import { Scissors, Clock, Check } from "lucide-react";
import { useCuttingEffect } from "@/hooks/useCuttingEffect";

interface ServiceCardProps {
  name: string;
  description: string;
  price: string;
  duration?: string;
  isPopular?: boolean;
  onBook: () => void;
  delay?: number;
}

const ServiceCard = ({
  name,
  description,
  price,
  duration = "30 min",
  isPopular = false,
  onBook,
  delay = 0,
}: ServiceCardProps) => {
  const { createParticles } = useCuttingEffect();

  // Check if Easter special is still active (valid till 07/04/2026)
  const isEasterActive = name.includes("Easter") && new Date() <= new Date("2026-04-07T23:59:59");
  // Check if Eid special is still active (valid till 29/05/2026)
  const isEidActive = name.includes("Eid") && new Date() <= new Date("2026-05-29T23:59:59");
  const isSpecialGlow = isEasterActive || isEidActive;

  const handleBookClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    createParticles(e);
    // Small delay before opening modal for visual effect
    setTimeout(() => {
      onBook();
    }, 150);
  };

  return (
    <div
      className={`group relative rounded-2xl p-6 transition-all duration-500 card-hover opacity-0 animate-fade-in-up ${
        isPopular
          ? "gradient-card border-2 border-primary/50 shadow-glow"
          : "bg-card border border-border hover:border-primary/30"
      } ${isSpecialGlow ? "animate-red-glow" : ""}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 animate-shimmer" />
      </div>

      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="gradient-accent text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full animate-pulse-subtle">
            Popular
          </span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12 ${
              isPopular ? "gradient-accent" : "bg-primary/20"
            }`}
          >
            <Scissors className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
              {name}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">{description}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6 relative z-10">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold text-accent group-hover:scale-110 transition-transform duration-300">{price}</span>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>
        <button
          onClick={handleBookClick}
          className={`relative px-5 py-2.5 rounded-full font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105 active:scale-95 overflow-hidden cutting-effect ${
            isPopular
              ? "gradient-accent text-primary-foreground btn-glow"
              : "bg-muted text-foreground hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          <span className="relative z-10">Book</span>
        </button>
      </div>

      {/* Features for popular */}
      {isPopular && (isEasterActive || isEidActive) ? (
        <div className="mt-4 pt-4 border-t border-border/50 relative z-10 space-y-1">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-accent" />
            <span>Premium straight-razor experience</span>
          </div>
          <p className="text-xs text-muted-foreground/70 italic mt-2">
            T&C: Valid till {isEidActive ? "29/05/2026" : "07/04/2026"}
          </p>
        </div>
      ) : isPopular ? (
        <div className="mt-4 pt-4 border-t border-border/50 relative z-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-accent" />
            <span>Premium experience included</span>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ServiceCard;
