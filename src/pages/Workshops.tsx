import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Clock, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { CALENDLY_URL, KIDS_REQUEST_URL, bookingPath } from "@/lib/booking";

const workshops = [
  {
    title: "Flow Foundations", bookingClass: "Hula Hoop - Beginners",
    description: "Perfect for absolute beginners. Learn basic moves, find your rhythm, and build confidence with the hoop.",
    duration: "90 minutes", capacity: "6-8 people", price: "€35", location: "Berlin & Delhi",
    highlights: ["Basic on-body moves", "Rhythm and timing", "Body awareness", "Confidence building"]
  },
  {
    title: "Tricks & Transitions", bookingClass: "Hula Hoop - Advanced",
    description: "Take your flow to the next level with smooth transitions and impressive tricks.",
    duration: "2 hours", capacity: "4-6 people", price: "€45", location: "Berlin & Delhi",
    highlights: ["Advanced moves", "Flow combinations", "Transition techniques", "Creative expression"]
  },
  {
    title: "Kids Flow",
    description: "Playful movement sessions designed specifically for children aged 6-14.",
    duration: "60 minutes", capacity: "8-10 kids", price: "€25", location: "Berlin, Delhi & Schools",
    highlights: ["Age-appropriate moves", "Fun games", "Coordination skills", "Creative play"]
  }
];

const privateSession = {
  title: "1-on-1 Private Sessions",
  description: "Personalized coaching tailored to your specific goals and learning style.",
  duration: "60-90 minutes", price: "€60-80",
  locations: ["Berlin (in-person)", "Delhi (in-person)", "Online (worldwide)"]
};

export default function Workshops() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        <section className="py-16 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6">
              Workshops & <span className="text-primary">Sessions</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Find the perfect learning experience for your flow journey
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-4">Group Workshops</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
              Learn together, flow together. All workshops welcome complete beginners.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {workshops.map((workshop, index) => (
                <Card key={index} className="relative overflow-hidden group hover:shadow-glow transition-all duration-300 bg-card border-border text-left">
                  <CardHeader>
                    <CardTitle className="font-heading text-xl text-foreground">{workshop.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">{workshop.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground"><Clock className="w-4 h-4" />{workshop.duration}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground"><Users className="w-4 h-4" />{workshop.capacity}</div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="w-4 h-4" />{workshop.location}</div>
                    </div>
                    <div className="mb-6">
                      <h4 className="font-semibold text-foreground mb-2">What you'll learn:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {workshop.highlights.map((h, idx) => (
                          <li key={idx} className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-primary rounded-full" />{h}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-2xl text-foreground">{workshop.price}</span>
                      <Button variant="flow" size="sm" className="group" asChild>
                        {workshop.bookingClass ? (
                          <Link to={bookingPath(workshop.bookingClass)}>
                            Book Now <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" />
                          </Link>
                        ) : (
                          <a href={KIDS_REQUEST_URL}>Ask by Email</a>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-4">Private 1-on-1 Sessions</h2>
            <p className="text-lg text-white/60 mb-12">Get personalized guidance tailored to your unique goals.</p>
            <Card className="max-w-2xl mx-auto shadow-glow bg-card border-border">
              <CardContent className="p-8 text-center">
                <h3 className="font-heading text-2xl text-foreground mb-2">{privateSession.title}</h3>
                <p className="text-muted-foreground mb-4">{privateSession.description}</p>
                <div className="flex flex-col items-center gap-2 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2"><Clock className="w-4 h-4" />{privateSession.duration}</div>
                  {privateSession.locations.map((loc, idx) => (
                    <div key={idx} className="flex items-center gap-2"><MapPin className="w-4 h-4" />{loc}</div>
                  ))}
                </div>
                <span className="font-bold text-3xl text-foreground block mb-6">{privateSession.price}</span>
                <Button variant="flow" size="lg" className="w-full" asChild>
                  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Schedule Session</a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-6">Ready to book?</h2>
            <p className="text-lg text-muted-foreground mb-8">Have questions about which workshop is right for you? Let's chat!</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="flow" size="lg" asChild>
                <Link to={bookingPath()}>Book a Class</Link>
              </Button>
              <Button variant="outline" size="lg" asChild><Link to="/contact">Contact Me</Link></Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
