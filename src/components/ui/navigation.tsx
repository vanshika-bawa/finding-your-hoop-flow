import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import { Menu, X } from "lucide-react";
import { GIFT_VOUCHER, bookingPath } from "@/lib/booking";
import FlowLogo from "@/components/FlowLogo";
import { VoucherTicker } from "@/components/VoucherTicker";

const navItems: { name: string; path: string; state?: { scrollTo: string } }[] = [
  { name: "Classes", path: "/", state: { scrollTo: "classes" } },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

export const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const showTicker = new Date() < GIFT_VOUCHER.christmasDeadline;

  return (
    <>
    {/* The header floats over the page, so this keeps the space the running line takes. */}
    {showTicker && <div className="h-8 bg-black" />}
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      {showTicker && <VoucherTicker />}
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="hover:scale-105 transition-transform duration-300">
            <div className="logo-glossy-container">
              <FlowLogo height={28} className="text-neutral-900" />
            </div>
          </Link>

          <div className="hidden md:flex items-center space-x-8 ml-auto mr-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                state={item.state}
                className={cn(
                  "relative font-medium transition-all duration-300 hover:text-primary",
                  "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all after:duration-300",
                  "hover:after:w-full",
                  location.pathname === item.path && !item.state ? "text-primary after:w-full" : "text-foreground"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <Button variant="flow" size="sm" className="ml-auto md:ml-0" asChild>
            <Link to={bookingPath()} onClick={() => setIsMenuOpen(false)}>Book a Class</Link>
          </Button>

          <button
            className="md:hidden ml-2 p-2 text-foreground hover:text-primary transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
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
                  state={item.state}
                  className={cn(
                    "font-medium transition-colors duration-300 hover:text-primary px-2 py-1",
                    location.pathname === item.path && !item.state ? "text-primary" : "text-foreground"
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
    </>
  );
};
