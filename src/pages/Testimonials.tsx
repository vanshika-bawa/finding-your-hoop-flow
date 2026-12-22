import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote } from "lucide-react";
import { Footer } from "@/components/Footer";
import { CLASS_BOOKING_URL } from "@/lib/booking";
import { Link } from "react-router-dom";


const testimonials = [
  { name: "Sarah M.", location: "Berlin", session: "Flow Foundations Workshop", text: "I was so nervous to try hooping, but the supportive environment made all the difference. Now I flow freely and feel so much more confident in my body!", rating: 5 },
  { name: "Ahmed K.", location: "Delhi", session: "Private 1-on-1 Session", text: "The personalized approach was exactly what I needed. I went from dropping the hoop every few seconds to creating my own flow sequences!", rating: 5 },
  { name: "Lisa T.", location: "Online", session: "Tricks & Transitions", text: "Even through online sessions, the teaching was clear and encouraging. I've discovered a playful side of myself I didn't know existed.", rating: 5 },
  { name: "Maya P.", location: "Berlin", session: "Kids Flow Session", text: "My 8-year-old daughter loves these classes! She's become so much more coordinated and confident. It's pure joy to watch her spin and smile.", rating: 5, isParent: true },
];

export default function Testimonials() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        <section className="py-16 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6">
              Student <span className="text-primary">Stories</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Hear from amazing humans who found their flow
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {testimonials.map((t, index) => (
                <Card key={index} className="relative overflow-hidden group hover:shadow-glow transition-all duration-300 bg-card border-border">
                  <CardContent className="p-8">
                    <div className="absolute top-6 right-6 opacity-20"><Quote className="w-8 h-8 text-primary" /></div>
                    <div className="flex gap-1 mb-4">
                      {[...Array(t.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                      ))}
                    </div>
                    <blockquote className="text-lg text-foreground mb-6 leading-relaxed italic">"{t.text}"</blockquote>
                    <div>
                      <p className="font-semibold text-foreground">{t.name}{t.isParent && <span className="text-sm text-muted-foreground ml-1">(Parent)</span>}</p>
                      <p className="text-sm text-muted-foreground">{t.location}</p>
                      <p className="text-sm text-primary font-medium">{t.session}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-12">Transforming Lives Through Movement</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { val: "8+", label: "Years Teaching" },
                { val: "500+", label: "Students Taught" },
                { val: "2", label: "Cities" },
                { val: "∞", label: "Flow Possibilities" },
              ].map(({ val, label }) => (
                <div key={label} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{val}</div>
                  <div className="text-sm text-white/60">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">Ready to write your own flow story?</h2>
            <p className="text-lg text-muted-foreground mb-8">Your transformation starts with a single spin.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="flow" size="lg" asChild>
                <a href={CLASS_BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Your First Class</a>
              </Button>
              <Link to="/workshops"><Button variant="outline" size="lg">View Workshops</Button></Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
