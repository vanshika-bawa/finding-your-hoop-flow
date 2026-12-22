import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Heart, Users, Globe, Sparkles } from "lucide-react";
import { Footer } from "@/components/Footer";
import { InstagramReels } from "@/components/InstagramReels";
import { StudentStories } from "@/components/StudentStories";
import { bookingPath } from "@/lib/booking";
import { Link } from "react-router-dom";
import vanshikaPortrait from "@/assets/vanshika-portrait.jpg";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        <section className="py-16 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6">
              About <span className="text-primary">My Journey</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              From self-taught beginner to empowering movement teacher
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-16 mb-20">
              <div className="shrink-0">
                <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg">
                  <img src={vanshikaPortrait} alt="Vanshika — hula hoop flow teacher" className="w-full h-full object-cover object-[42%_30%]" />
                </div>
              </div>
              <div className="text-center md:text-left">
                <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">My Story</h2>
                <div className="space-y-4 text-lg text-muted-foreground">
                  <p>I discovered hula hooping in 2016, completely by accident. Like many people, I was intimidated by the hoop at first — it seemed impossible, graceful, and definitely not for me.</p>
                  <p>But something magical happened when I started moving with it. The hoop became my teacher, showing me how to be present, playful, and connected to my body in ways I had never experienced.</p>
                  <p>As a self-taught dancer, I learned that there's no "right" way to move. Every body is different, every flow is unique, and that's exactly what makes it beautiful.</p>
                </div>
              </div>
            </div>

            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">My Teaching Style</h2>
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

        <section className="py-16 bg-card">
          <div className="container mx-auto px-6">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-10 text-center">Watch the Flow</h2>
            <InstagramReels />
          </div>
        </section>

        <section id="stories" className="py-16 scroll-mt-16">
          <div className="container mx-auto px-6">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-10 text-center">Student Stories</h2>
            <StudentStories />
          </div>
        </section>

        <section className="py-16 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-6">
                Ready to start your flow journey?
              </h2>
              <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold" asChild>
                <Link to={bookingPath()}>Book a Class</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
