import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className="flex-1 flex items-center justify-center pt-24">
        <div className="text-center px-6">
          <h1 className="font-heading font-black text-8xl md:text-9xl text-primary mb-4">404</h1>
          <p className="text-xl md:text-2xl text-foreground mb-2 font-heading">Page not found</p>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Looks like this page spun out of the flow. Let's get you back on track.
          </p>
          <Link to="/">
            <Button variant="flow" size="lg">Back to Home</Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
