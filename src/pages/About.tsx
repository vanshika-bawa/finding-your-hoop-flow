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
          <div className="container mx-auto px-6 text-center">
            <div className="mb-8 flex justify-center">
              <AnimatedHoop size="lg" />
            </div>
            <h1 className="font-display font-bold text-4xl md:text-6xl text-white mb-6">
              About <span className="text-primary">My Journey</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From self-taught beginner to empowering movement teacher
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl mx-auto text-center mb-20">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">My Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>I discovered hula hooping in 2016, completely by accident. Like many people, I was intimidated by the hoop at first — it seemed impossible, graceful, and definitely not for me.</p>
                <p>But something magical happened when I started moving with it. The hoop became my teacher, showing me how to be present, playful, and connected to my body in ways I had never experienced.</p>
                <p>As a self-taught dancer, I learned that there's no "right" way to move. Every body is different, every flow is unique, and that's exactly what makes it beautiful.</p>
              </div>
            </div>

            {/* Teaching Philosophy */}
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">My Teaching Style</h2>
              <div className="space-y-4 text-lg text-muted-foreground mb-12">
                <p>Since 2016, I've been sharing this practice with others, helping them move from "I could never do that" to flowing with confidence and creativity.</p>
                <p>Whether you're picking up a hoop for the first time or looking to deepen your flow, my approach is always intuitive, supportive, and movement-focused.</p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { icon: Heart, label: "Intuitive", desc: "Trust your body's wisdom" },
                  { icon: Users, label: "Supportive", desc: "Safe space for all levels" },
                  { icon: Globe, label: "Inclusive", desc: "Every body belongs" },
                  { icon: Sparkles, label: "Playful", desc: "Joy in movement" },
                ].map(({ icon: Icon, label, desc }) => (
                  <div key={label} className="text-center p-6 bg-card rounded-lg border border-border">
                    <Icon className="w-8 h-8 text-primary mx-auto mb-3" />
                    <h3 className="font-semibold text-foreground">{label}</h3>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-white mb-6">
                Ready to start your flow journey?
              </h2>
              <p className="text-lg text-white/60 mb-8">
                Join me in Berlin, Delhi, or online for a transformative movement experience.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="flow" size="lg">Book a Workshop</Button>
                <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10">Get in Touch</Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
