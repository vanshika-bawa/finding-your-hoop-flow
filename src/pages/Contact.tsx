import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, MapPin, Instagram, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { Footer } from "@/components/Footer";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24">
        <section className="py-16 bg-hero-gradient">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-6">
              Get in <span className="text-primary">Touch</span>
            </h1>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Ready to start your flow journey? I'd love to hear from you!
            </p>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto grid lg:grid-cols-2 gap-12">
              <Card className="shadow-glow bg-card border-border">
                <CardHeader>
                  <CardTitle className="font-heading text-2xl text-foreground flex items-center gap-3">
                    <MessageCircle className="w-6 h-6 text-primary" />Send a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-foreground">Your Name</Label>
                      <Input id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Enter your name" required className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-foreground">Email Address</Label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} placeholder="your.email@example.com" required className="mt-2" />
                    </div>
                    <div>
                      <Label htmlFor="message" className="text-foreground">Message</Label>
                      <Textarea id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your interest in hula hooping..." rows={6} required className="mt-2 resize-none" />
                    </div>
                    <Button type="submit" variant="flow" size="lg" className="w-full group">
                      Send Message <Send className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <div className="space-y-6">
                {[
                  { icon: Mail, title: "Email", content: <a href="mailto:Vanshika.bawa@findingyourflow.de" className="text-primary font-medium hover:underline">Vanshika.bawa@findingyourflow.de</a>, desc: "For bookings, questions, or just to say hi:" },
                  { icon: MapPin, title: "Locations", content: (
                    <div className="space-y-2 text-muted-foreground text-sm">
                      <p><span className="font-medium text-foreground">Berlin, Germany</span> — In-person</p>
                      <p><span className="font-medium text-foreground">Delhi, India</span> — In-person</p>
                      <p><span className="font-medium text-foreground">Online</span> — Worldwide</p>
                    </div>
                  ), desc: "" },
                  { icon: Instagram, title: "Follow the Flow", content: (
                    <div className="flex flex-col gap-2">
                      <a href="https://www.instagram.com/findingyourflow.de/" className="inline-flex items-center gap-2 text-primary font-medium hover:underline" target="_blank" rel="noopener noreferrer">@findingyourflow.de</a>
                      <a href="https://www.instagram.com/vanshikabawa/" className="inline-flex items-center gap-2 text-primary font-medium hover:underline" target="_blank" rel="noopener noreferrer">@vanshikabawa</a>
                    </div>
                  ), desc: "Daily flow inspiration and student spotlights." },
                ].map(({ icon: Icon, title, content, desc }) => (
                  <Card key={title} className="bg-card border-border">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <Icon className="w-5 h-5 text-primary" />
                        <h3 className="font-heading font-semibold text-lg text-foreground">{title}</h3>
                      </div>
                      {desc && <p className="text-muted-foreground text-sm mb-2">{desc}</p>}
                      {content}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="py-20 bg-muted">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-12">FAQ</h2>
              <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                  { q: "Do I need experience?", a: "Absolutely not! I specialize in working with complete beginners." },
                  { q: "What should I bring?", a: "Just comfortable clothes and a water bottle. I provide all the hoops." },
                  { q: "How do I book a session?", a: "Send me a message through this form or use any Book button on this site to pick a time online." },
                  { q: "Are online sessions effective?", a: "Yes! Many students have had amazing breakthroughs in online sessions." },
                ].map(({ q, a }) => (
                  <div key={q}>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{q}</h3>
                    <p className="text-muted-foreground">{a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
