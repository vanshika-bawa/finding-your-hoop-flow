import { useState } from "react";
import { Navigation } from "@/components/ui/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AnimatedHoop } from "@/components/AnimatedHoop";
import { Mail, MapPin, Instagram, Send, MessageCircle } from "lucide-react";
import { toast } from "sonner";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    toast.success("Message sent! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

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
                Get in <span 
                  style={{
                    background: 'linear-gradient(135deg, #ff6b6b 0%, #4ecdc4 50%, #ffe66d 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >Touch</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Ready to start your flow journey? Have questions? I'd love to hear from you!
              </p>
            </div>
          </div>
        </section>

        {/* Contact Content */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              
              {/* Contact Form */}
              <Card className="shadow-glow">
                <CardHeader>
                  <CardTitle className="font-display text-2xl text-foreground flex items-center gap-3">
                    <MessageCircle className="w-6 h-6 text-coral" />
                    Send a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <Label htmlFor="name" className="text-foreground">Your Name</Label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        className="mt-2"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email" className="text-foreground">Email Address</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        required
                        className="mt-2"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message" className="text-foreground">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your interest in hula hooping, any questions you have, or what you'd like to achieve..."
                        rows={6}
                        required
                        className="mt-2 resize-none"
                      />
                    </div>
                    
                    <Button type="submit" variant="flow" size="lg" className="w-full group">
                      Send Message
                      <Send className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                <Card>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Mail className="w-6 h-6 text-coral" />
                      <h3 className="font-display font-semibold text-xl text-foreground">Email</h3>
                    </div>
                    <p className="text-muted-foreground mb-2">
                      For bookings, questions, or just to say hi:
                    </p>
                    <a href="mailto:hello@findyourflow.com" className="text-coral font-medium hover:underline">
                      hello@findyourflow.com
                    </a>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <MapPin className="w-6 h-6 text-pink" />
                      <h3 className="font-display font-semibold text-xl text-foreground">Locations</h3>
                    </div>
                    <div className="space-y-3 text-muted-foreground">
                      <div>
                        <p className="font-medium text-foreground">Berlin, Germany</p>
                        <p className="text-sm">In-person workshops & private sessions</p>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Delhi, India</p>
                        <p className="text-sm">In-person workshops & private sessions</p>
                      </div>
                      <div>
                        <p className="font-medium text-foreground">Online</p>
                        <p className="text-sm">Virtual sessions available worldwide</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <Instagram className="w-6 h-6 text-orange" />
                      <h3 className="font-display font-semibold text-xl text-foreground">Follow the Flow</h3>
                    </div>
                    <p className="text-muted-foreground mb-4">
                      See daily flow inspiration, behind-the-scenes, and student spotlights.
                    </p>
                    <a 
                      href="https://instagram.com/findyourflow" 
                      className="inline-flex items-center gap-2 text-coral font-medium hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @findyourflow
                      <Instagram className="w-4 h-4" />
                    </a>
                  </CardContent>
                </Card>

                {/* Floating hoop animation */}
                <div className="flex justify-center">
                  <AnimatedHoop size="md" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-hero-gradient">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto">
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground text-center mb-12">
                Frequently Asked Questions
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Do I need experience?</h3>
                  <p className="text-muted-foreground mb-6">
                    Absolutely not! I specialize in working with complete beginners. Everyone starts somewhere, and I'm here to support you from your very first spin.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">What should I bring?</h3>
                  <p className="text-muted-foreground mb-6">
                    Just comfortable clothes you can move in and a water bottle. I provide all the hoops in different sizes to find your perfect fit.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">How do I book a session?</h3>
                  <p className="text-muted-foreground mb-6">
                    Simply send me a message through this form or email me directly. I'll get back to you within 24 hours with available times.
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-2">Are online sessions effective?</h3>
                  <p className="text-muted-foreground mb-6">
                    Yes! Many students have had amazing breakthroughs in online sessions. I provide clear instruction and personalized feedback via video call.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}