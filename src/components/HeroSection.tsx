import { Button } from "@/components/ui/button";
import { AnimatedHoop } from "./AnimatedHoop";
import { ArrowRight, Calendar } from "lucide-react";
import heroImage from "@/assets/hero-hula-hoop.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero-gradient">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Floating Hoops */}
      <div className="absolute inset-0 pointer-events-none">
        <AnimatedHoop size="sm" className="absolute top-20 left-10 opacity-30" />
        <AnimatedHoop size="md" className="absolute top-40 right-20 opacity-20" />
        <AnimatedHoop size="lg" className="absolute bottom-32 left-20 opacity-25" />
        <AnimatedHoop size="sm" className="absolute bottom-20 right-10 opacity-30" />
      </div>
      
      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Main Animated Hoop */}
          <div className="mb-8 flex justify-center">
            <AnimatedHoop size="xl" />
          </div>
          
          {/* Hero Text */}
          <h1 className="font-display font-bold text-5xl md:text-7xl lg:text-8xl text-foreground mb-6 leading-tight">
            Find Your
            <span className="block bg-flow-gradient bg-clip-text text-transparent">
              Flow
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Transform your relationship with movement — one spin at a time.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="flow" size="lg" className="group">
              Book a Workshop
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Calendar className="mr-2" />
              Schedule 1-on-1
            </Button>
          </div>
          
          {/* Subtitle */}
          <p className="mt-8 text-sm text-muted-foreground">
            Teaching in Berlin & Delhi • Online sessions available
          </p>
        </div>
      </div>
    </section>
  );
};