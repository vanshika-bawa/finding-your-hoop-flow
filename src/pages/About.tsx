import { AnimatedHoop } from "@/components/AnimatedHoop";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        {/* Hero Section */}
        <section className="py-16 bg-hero-gradient">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-8 flex justify-center">
                <AnimatedHoop size="lg" />
              </div>
              <h1 className="font-display font-bold text-4xl md:text-6xl text-foreground mb-6">
                About <span 
                  style={{
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #ffe66d 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >My Journey</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                From self-taught beginner to empowering movement teacher
              </p>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
                <div>
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                    My Story
                  </h2>
                  <div className="space-y-4 text-lg text-muted-foreground">
                    <p>
                      I discovered hula hooping in 2016, completely by accident. Like many people, I was intimidated by the hoop at first — it seemed impossible, graceful, and definitely not for me.
                    </p>
                    <p>
                      But something magical happened when I started moving with it. The hoop became my teacher, showing me how to be present, playful, and connected to my body in ways I had never experienced.
                    </p>
                    <p>
                      As a self-taught dancer, I learned that there's no "right" way to move. Every body is different, every flow is unique, and that's exactly what makes it beautiful.
                    </p>
                  </div>
                </div>
                <div className="relative">
                  <AnimatedHoop size="xl" className="mx-auto" />
                </div>
              </div>

              {/* Teaching Philosophy */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="order-2 md:order-1">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                      <Heart className="w-8 h-8 text-coral mx-auto mb-3" />
                      <h3 className="font-semibold text-foreground">Intuitive</h3>
                      <p className="text-sm text-muted-foreground">Trust your body's wisdom</p>
                    </div>
                    <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                      <Users className="w-8 h-8 text-pink mx-auto mb-3" />
                      <h3 className="font-semibold text-foreground">Supportive</h3>
                      <p className="text-sm text-muted-foreground">Safe space for all levels</p>
                    </div>
                    <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                      <Globe className="w-8 h-8 text-orange mx-auto mb-3" />
                      <h3 className="font-semibold text-foreground">Inclusive</h3>
                      <p className="text-sm text-muted-foreground">Every body belongs</p>
                    </div>
                    <div className="text-center p-6 bg-card rounded-lg shadow-sm">
                      <Sparkles className="w-8 h-8 text-coral mx-auto mb-3" />
                      <h3 className="font-semibold text-foreground">Playful</h3>
                      <p className="text-sm text-muted-foreground">Joy in movement</p>
                    </div>
                  </div>
                </div>
                <div className="order-1 md:order-2">
                  <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                    My Teaching Style
                  </h2>
                  <div className="space-y-4 text-lg text-muted-foreground">
                    <p>
                      Since 2016, I've been sharing this practice with others, helping them move from "I could never do that" to flowing with confidence and creativity.
                    </p>
                    <p>
                      Whether you're picking up a hoop for the first time or looking to deepen your flow, my approach is always intuitive, supportive, and movement-focused.
                    </p>
                    <p>
                      I believe the hoop is just a tool — the real magic happens when you connect with your own unique way of moving through the world.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                Ready to start your flow journey?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join me in Berlin, Delhi, or online for a transformative movement experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="flow" size="lg">
                  Book a Workshop
                </Button>
                <Button variant="outline" size="lg">
                  Get in Touch
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}