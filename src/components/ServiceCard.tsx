import { Scissors, Clock, Check } from "lucide-react";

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
  return (
    <div
      className={`group relative rounded-2xl p-6 transition-all duration-500 card-hover opacity-0 animate-fade-in-up ${
        isPopular
          ? "gradient-card border-2 border-primary/50 shadow-glow"
          : "bg-card border border-border"
      }`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="gradient-accent text-primary-foreground text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full">
            Popular
          </span>
        </div>
      )}

      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`p-2 rounded-lg ${
              isPopular ? "gradient-accent" : "bg-primary/20"
            }`}
          >
            <Scissors className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-foreground">
              {name}
            </h3>
            <p className="text-muted-foreground text-sm mt-1">{description}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-4">
          <span className="text-2xl font-bold text-accent">{price}</span>
          <div className="flex items-center gap-1 text-muted-foreground text-sm">
            <Clock className="h-4 w-4" />
            <span>{duration}</span>
          </div>
        </div>
        <button
          onClick={onBook}
          className={`px-5 py-2.5 rounded-full font-semibold text-sm uppercase tracking-wide transition-all duration-300 hover:scale-105 ${
            isPopular
              ? "gradient-accent text-primary-foreground btn-glow"
              : "bg-muted text-foreground hover:bg-primary hover:text-primary-foreground"
          }`}
        >
          Book
        </button>
      </div>

      {/* Features for popular */}
      {isPopular && (
        <div className="mt-4 pt-4 border-t border-border/50">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-accent" />
            <span>Premium experience included</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceCard;
