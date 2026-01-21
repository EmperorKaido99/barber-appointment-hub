import logo from "@/assets/logo.png";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-card border-t border-border overflow-hidden">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <ScrollReveal animation="fade-right" delay={0}>
            <div className="space-y-4">
              <img src={logo} alt="RJA Cuts" className="h-16 w-auto" />
              <p className="text-muted-foreground text-sm leading-relaxed">
                The Look of a Gentleman. Premium grooming services in Cape Town since 2024.
              </p>
            </div>
          </ScrollReveal>

          {/* Contact Info */}
          <ScrollReveal animation="fade-up" delay={0.1}>
            <div className="space-y-4">
              <h4 className="font-display text-xl font-semibold text-foreground">
                Contact Us
              </h4>
              <div className="space-y-3">
                <a
                  href="#"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <MapPin className="h-5 w-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">Cape Town, South Africa</span>
                </a>
                <a
                  href="tel:+27000000000"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <Phone className="h-5 w-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">Call for appointment</span>
                </a>
                <a
                  href="mailto:Rogerandreas6@gmail.com"
                  className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
                >
                  <Mail className="h-5 w-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">Rogerandreas6@gmail.com</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Hours */}
          <ScrollReveal animation="fade-left" delay={0.2}>
            <div className="space-y-4">
              <h4 className="font-display text-xl font-semibold text-foreground">
                Opening Hours
              </h4>
              <div className="space-y-3">
                <div className="flex items-start gap-3 text-muted-foreground">
                  <Clock className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <div className="text-sm space-y-1">
                    <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p>Saturday: 9:00 AM - 4:00 PM</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/20 hover:bg-primary/20 transition-colors">
                <p className="text-sm text-foreground font-medium">
                  🏠 House Calls Available
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  From 3+ heads at one address
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Bottom Bar */}
        <ScrollReveal animation="fade-up" delay={0.3}>
          <div className="mt-12 pt-6 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted-foreground text-sm">
              © {currentYear} RJA Cuts. All rights reserved.
            </p>
            <p className="text-muted-foreground text-xs">
              EST. 2024 • Cape Town
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
};

export default Footer;
