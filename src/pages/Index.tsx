import { Navigation } from "@/components/ui/navigation";
import { HeroSection } from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { AnimatedHoop } from "@/components/AnimatedHoop";
import { ArrowRight, Heart, Users, Sparkles, Calendar } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Why Flow Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto text-center">
            <h2 className="font-display font-bold text-3xl md:text-5xl text-foreground mb-6">
              Why Choose <span className="bg-flow-gradient bg-clip-text text-transparent">Flow?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-16 max-w-3xl mx-auto">
              More than just hula hooping — it's about discovering confidence, creativity, and joy in movement.
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center group">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <Heart className="w-16 h-16 text-coral group-hover:scale-110 transition-transform duration-300" />
                    <AnimatedHoop size="sm" className="absolute -top-2 -right-2 opacity-60" />
                  </div>
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-4">Build Confidence</h3>
                <p className="text-muted-foreground">
                  Transform from "I could never do that" to flowing with self-assurance and body positivity.
                </p>
              </div>
              
              <div className="text-center group">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <Users className="w-16 h-16 text-pink group-hover:scale-110 transition-transform duration-300" />
                    <AnimatedHoop size="sm" className="absolute -top-2 -right-2 opacity-60" />
                  </div>
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-4">Safe Community</h3>
                <p className="text-muted-foreground">
                  Learn in a supportive, non-judgmental environment where every body and every flow is celebrated.
                </p>
              </div>
              
              <div className="text-center group">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <Sparkles className="w-16 h-16 text-orange group-hover:scale-110 transition-transform duration-300" />
                    <AnimatedHoop size="sm" className="absolute -top-2 -right-2 opacity-60" />
                  </div>
                </div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-4">Creative Expression</h3>
                <p className="text-muted-foreground">
                  Discover your unique style and express yourself through intuitive, flowing movement.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Quick CTA Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8 flex justify-center">
              <AnimatedHoop size="lg" />
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
              Ready to Find Your Flow?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join me in Berlin, Delhi, or online. Your movement journey starts with a single spin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="flow" size="lg" className="group">
                Book a Workshop
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg">
                <Calendar className="mr-2" />
                Schedule 1-on-1
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
