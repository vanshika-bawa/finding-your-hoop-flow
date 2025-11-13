import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimatedHoop } from "@/components/AnimatedHoop";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    location: "Berlin",
    session: "Flow Foundations Workshop",
    text: "I was so nervous to try hooping, but the supportive environment made all the difference. Now I flow freely and feel so much more confident in my body!",
    rating: 5
  },
  {
    name: "Ahmed K.", 
    location: "Delhi",
    session: "Private 1-on-1 Session",
    text: "The personalized approach was exactly what I needed. I went from dropping the hoop every few seconds to creating my own flow sequences!",
    rating: 5
  },
  {
    name: "Lisa T.",
    location: "Online",
    session: "Tricks & Transitions",
    text: "Even through online sessions, the teaching was clear and encouraging. I've discovered a playful side of myself I didn't know existed.",
    rating: 5
  },
  {
    name: "Maya P.",
    location: "Berlin",
    session: "Kids Flow Session",
    text: "My 8-year-old daughter loves these classes! She's become so much more coordinated and confident. It's pure joy to watch her spin and smile.",
    rating: 5,
    isParent: true
  }
];

export default function Testimonials() {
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
                Student <span 
                  style={{
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #ffe66d 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >Stories</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Hear from amazing humans who found their flow and transformed their relationship with movement
              </p>
            </div>
          </div>
        </section>

        {/* Testimonials Grid */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="relative overflow-hidden group hover:shadow-glow transition-all duration-300">
                  <CardContent className="p-8">
                    {/* Quote Icon */}
                    <div className="absolute top-6 right-6 opacity-20">
                      <Quote className="w-8 h-8 text-coral" />
                    </div>
                    
                    {/* Rating Stars */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-coral text-coral" />
                      ))}
                    </div>
                    
                    {/* Testimonial Text */}
                    <blockquote className="text-lg text-foreground mb-6 leading-relaxed italic">
                      "{testimonial.text}"
                    </blockquote>
                    
                    {/* Student Info */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-semibold text-foreground">
                          {testimonial.name}
                          {testimonial.isParent && <span className="text-sm text-muted-foreground ml-1">(Parent)</span>}
                        </p>
                        <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                        <p className="text-sm text-coral font-medium">{testimonial.session}</p>
                      </div>
                      <div className="opacity-60">
                        <AnimatedHoop size="sm" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-12">
                Transforming Lives Through Movement
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-coral mb-2">8+</div>
                  <div className="text-sm text-muted-foreground">Years Teaching</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-pink mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Students Taught</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-orange mb-2">2</div>
                  <div className="text-sm text-muted-foreground">Cities</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-coral mb-2">∞</div>
                  <div className="text-sm text-muted-foreground">Flow Possibilities</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                Ready to write your own flow story?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join hundreds of students who've discovered the joy of movement. Your transformation starts with a single spin.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="flow" size="lg">
                  Start Your Journey
                </Button>
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}