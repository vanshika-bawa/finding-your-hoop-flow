import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Menu, X } from "lucide-react";
import FlowLogo from "@/components/FlowLogo";

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Workshops", path: "/workshops" },
  { name: "Blog", path: "/blog" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "Contact", path: "/contact" },
];

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:scale-105 transition-transform duration-300">
            <div className="logo-glossy-container">
              <FlowLogo height={28} className="text-foreground" />
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "relative font-medium transition-all duration-300 hover:text-primary",
                  "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300",
                  "hover:after:w-full",
                  location.pathname === item.path ? "text-primary after:w-full" : "text-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Button variant="flow" size="sm" onClick={() => {
              if (window.location.pathname === '/') {
                document.getElementById('book-a-session')?.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.location.href = '/#book-a-session';
              }
            }}>Book Session</Button>
          </div>

          <button
            className="md:hidden p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-4 pt-4">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={cn(
                    "font-medium transition-colors duration-300 hover:text-primary px-2 py-1",
                    location.pathname === item.path ? "text-primary" : "text-foreground"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <Button variant="flow" size="sm" className="self-start" onClick={() => {
                setIsMenuOpen(false);
                if (window.location.pathname === '/') {
                  document.getElementById('book-a-session')?.scrollIntoView({ behavior: 'smooth' });
                } else {
                  window.location.href = '/#book-a-session';
                }
              }}>Book Session</Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
