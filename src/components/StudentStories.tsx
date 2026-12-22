import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  { name: "Sarah M.", location: "Berlin", session: "Flow Foundations Workshop", text: "I was so nervous to try hooping, but the supportive environment made all the difference. Now I flow freely and feel so much more confident in my body!" },
  { name: "Ahmed K.", location: "Delhi", session: "Private 1-on-1 Session", text: "The personalized approach was exactly what I needed. I went from dropping the hoop every few seconds to creating my own flow sequences!" },
  { name: "Lisa T.", location: "Online", session: "Tricks & Transitions", text: "Even through online sessions, the teaching was clear and encouraging. I've discovered a playful side of myself I didn't know existed." },
  { name: "Maya P.", location: "Berlin", session: "Kids Flow Session", text: "My 8-year-old daughter loves these classes! She's become so much more coordinated and confident. It's pure joy to watch her spin and smile.", isParent: true },
];

export const StudentStories = () => (
  <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
    {testimonials.map(({ name, location, session, text, isParent }) => (
      <Card key={name} className="bg-card border-border">
        <CardContent className="p-6 md:p-8">
          <div className="flex gap-1 mb-4" aria-label="5 out of 5 stars">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-primary text-primary" />)}
          </div>
          <blockquote className="text-foreground mb-5 leading-relaxed italic">"{text}"</blockquote>
          <p className="font-semibold text-foreground text-sm">{name}{isParent && " (Parent)"}</p>
          <p className="text-xs text-muted-foreground">{location} · {session}</p>
        </CardContent>
      </Card>
    ))}
  </div>
);
