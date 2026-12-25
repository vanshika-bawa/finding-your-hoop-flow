import { Instagram, Mail } from "lucide-react";
import FlowLogo from "@/components/FlowLogo";
import { Link } from "react-router-dom";
import { bookingPath } from "@/lib/booking";
import { legalReady } from "@/lib/legal";

export const Footer = () => {
  return (
    <footer className="py-12 border-t border-border bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <Link to="/" className="logo-glossy-container inline-flex mb-4 hover:scale-105 transition-transform duration-300" aria-label="findingyourflow — Home">
              <FlowLogo height={24} className="text-neutral-900" />
            </Link>
            <p className="text-sm text-muted-foreground">
              Hula hoop flow dance, yoga &amp; movement.<br />Berlin &amp; Delhi · Since 2016
            </p>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground text-sm mb-3">Explore</h4>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link>
              <Link to="/" state={{ scrollTo: "classes" }} className="text-muted-foreground hover:text-primary transition-colors">Classes</Link>
              <Link to={bookingPath()} className="text-muted-foreground hover:text-primary transition-colors">Book a Class</Link>
              <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-foreground text-sm mb-3">Connect</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a href="https://www.instagram.com/findingyourflow.de/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Instagram className="w-4 h-4" /> @findingyourflow.de
              </a>
              <a href="https://www.instagram.com/vanshikabawa/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Instagram className="w-4 h-4" /> @vanshikabawa
              </a>
              <a href="mailto:Vanshika.bawa@findingyourflow.de" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Mail className="w-4 h-4" /> Vanshika.bawa@findingyourflow.de
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center">
          {legalReady && (
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-3 text-sm">
              <Link to="/impressum" className="text-muted-foreground hover:text-primary transition-colors">Impressum</Link>
              <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">Datenschutz / Privacy</Link>
              <Link to="/withdraw" className="font-semibold text-foreground underline hover:text-primary transition-colors">Vertrag widerrufen / Withdraw from contract</Link>
            </div>
          )}
          <p className="text-xs text-muted-foreground/50">© {new Date().getFullYear()} findingyourflow. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
