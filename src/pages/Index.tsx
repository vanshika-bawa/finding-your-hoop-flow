import { Navigation } from "@/components/ui/navigation";
import { HeroSection } from "@/components/HeroSection";
import { Button } from "@/components/ui/button";
import { InstagramFeed } from "@/components/InstagramFeed";
import { VideoSection } from "@/components/VideoSection";
import { ArrowRight, Heart, Users, Sparkles, Calendar } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      
      {/* Why Flow Section */}
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="font-heading font-black text-4xl md:text-6xl text-foreground mb-6 tracking-tight">
            Why Choose <span className="text-primary">Flow?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl mx-auto">
            More than just hula hooping — it's about discovering confidence, creativity, and joy in movement.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { icon: Heart, title: "Build Confidence", desc: "Transform from \"I could never do that\" to flowing with self-assurance and body positivity." },
              { icon: Users, title: "Safe Community", desc: "Learn in a supportive, non-judgmental environment where every body and every flow is celebrated." },
              { icon: Sparkles, title: "Creative Expression", desc: "Discover your unique style and express yourself through intuitive, flowing movement." },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="text-center group">
                <div className="mb-6 flex justify-center">
                  <Icon className="w-16 h-16 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <h3 className="font-heading font-bold text-xl text-foreground mb-4">{title}</h3>
                <p className="text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Quick CTA Section */}
      <section className="py-20 bg-hero-gradient">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="font-heading font-black text-4xl md:text-5xl text-white mb-6 tracking-tight">
              Ready to Find Your Flow?
            </h2>
            <p className="text-lg text-white/60 mb-8">
              Join me in Berlin, Delhi, or online. Your movement journey starts with a single spin.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="flow" size="lg" className="group">
                Book a Workshop
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">
                <Calendar className="mr-2" />
                Schedule 1-on-1
              </Button>
            </div>
          </div>
        </div>
      </section>

      <VideoSection />

      <section className="py-20">
        <div className="container mx-auto px-6">
          <InstagramFeed />
        </div>
      </section>
    </div>
  );
};

export default Index;
