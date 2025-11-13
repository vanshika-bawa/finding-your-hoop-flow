import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimatedHoop } from "@/components/AnimatedHoop";
import { Users, User, Clock, MapPin, Calendar, ArrowRight } from "lucide-react";

const workshops = [
  {
    title: "Flow Foundations",
    description: "Perfect for absolute beginners. Learn basic moves, find your rhythm, and build confidence with the hoop.",
    duration: "90 minutes",
    capacity: "6-8 people",
    price: "€35",
    location: "Berlin & Delhi",
    highlights: ["Basic on-body moves", "Rhythm and timing", "Body awareness", "Confidence building"]
  },
  {
    title: "Tricks & Transitions", 
    description: "Take your flow to the next level with smooth transitions and impressive tricks.",
    duration: "2 hours",
    capacity: "4-6 people", 
    price: "€45",
    location: "Berlin & Delhi",
    highlights: ["Advanced moves", "Flow combinations", "Transition techniques", "Creative expression"]
  },
  {
    title: "Kids Flow Sessions",
    description: "Playful movement sessions designed specifically for children aged 6-14.",
    duration: "60 minutes",
    capacity: "8-10 kids",
    price: "€25", 
    location: "Berlin, Delhi & Schools",
    highlights: ["Age-appropriate moves", "Fun games", "Coordination skills", "Creative play"]
  }
];

const privateSession = {
  title: "1-on-1 Private Sessions",
  description: "Personalized coaching tailored to your specific goals and learning style.",
  duration: "60-90 minutes",
  price: "€60-80",
  locations: ["Berlin (in-person)", "Delhi (in-person)", "Online (worldwide)"]
};

export default function Workshops() {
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
                Workshops & <span 
                  style={{
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #ffe66d 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >Sessions</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Find the perfect learning experience for your flow journey
              </p>
            </div>
          </div>
        </section>

        {/* Group Workshops */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                Group Workshops
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Learn together, flow together. All workshops welcome complete beginners and create a supportive environment for growth.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {workshops.map((workshop, index) => (
                <Card key={index} className="relative overflow-hidden group hover:shadow-glow transition-all duration-300">
                  <div className="absolute top-4 right-4">
                    <AnimatedHoop size="sm" />
                  </div>
                  <CardHeader>
                    <CardTitle className="font-display text-xl text-foreground">{workshop.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">{workshop.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {workshop.duration}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Users className="w-4 h-4" />
                        {workshop.capacity}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4" />
                        {workshop.location}
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-2">What you'll learn:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {workshop.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-coral rounded-full" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-2xl text-foreground">{workshop.price}</span>
                      <Button variant="flow" size="sm" className="group">
                        Book Now
                        <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Private Sessions */}
        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-4">
                  Private 1-on-1 Sessions
                </h2>
                <p className="text-lg text-muted-foreground">
                  Get personalized guidance tailored to your unique goals and learning style.
                </p>
              </div>

              <Card className="shadow-glow">
                <div className="grid md:grid-cols-2 gap-8">
                  <CardHeader className="space-y-6">
                    <div className="flex items-center gap-4">
                      <User className="w-8 h-8 text-coral" />
                      <CardTitle className="font-display text-2xl text-foreground">
                        {privateSession.title}
                      </CardTitle>
                    </div>
                    <CardDescription className="text-lg text-muted-foreground">
                      {privateSession.description}
                    </CardDescription>
                    
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        {privateSession.duration}
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          Available locations:
                        </div>
                        <ul className="ml-6 space-y-1">
                          {privateSession.locations.map((location, idx) => (
                            <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <div className="w-1.5 h-1.5 bg-pink rounded-full" />
                              {location}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex flex-col justify-center items-center text-center p-8">
                    <div className="mb-6">
                      <AnimatedHoop size="lg" />
                    </div>
                    <span className="font-bold text-3xl text-foreground mb-4">{privateSession.price}</span>
                    <p className="text-sm text-muted-foreground mb-6">
                      Perfect for personalized learning, specific goals, or flexible scheduling
                    </p>
                    <Button variant="flow" size="lg" className="w-full">
                      Schedule Session
                    </Button>
                  </CardContent>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6">
                Ready to book your session?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Have questions about which workshop is right for you? Let's chat!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="flow" size="lg">
                  <Calendar className="mr-2" />
                  See Schedule
                </Button>
                <Button variant="outline" size="lg">
                  Contact for Booking
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}