import { Link } from "react-router-dom";
import { Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CALENDLY_URL, GROUP_CLASSES, KIDS_REQUEST_URL, bookingPath } from "@/lib/booking";

/** Group classes, booked by email, followed by private sessions, booked in Calendly. */
export const ClassCards = () => (
  <div className="max-w-5xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {GROUP_CLASSES.map(({ name, description, highlights, duration, capacity, price }) => (
        <Card key={name} className="bg-card border-border hover:border-primary/40 transition-colors duration-300">
          <CardContent className="p-6 flex flex-col h-full">
            <h3 className="font-heading font-bold text-xl text-foreground mb-2">{name}</h3>
            <p className="text-muted-foreground text-sm mb-3">{description}</p>
            <p className="text-muted-foreground text-sm mb-5">
              <span className="text-foreground font-medium">You'll practise:</span> {highlights}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mt-auto mb-5">
              {duration && <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{duration}</span>}
              {capacity && <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{capacity}</span>}
              {price && <span className="font-bold text-xl text-foreground ml-auto">{price}</span>}
            </div>
            <Button variant="flow" className="w-full" asChild>
              <Link to={bookingPath(name)} aria-label={`Book ${name}`}>Book this class</Link>
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>

    <Card className="mt-6 bg-card border-border">
      <CardContent className="p-6 flex flex-col md:flex-row md:items-center gap-5">
        <div className="flex-1">
          <h3 className="font-heading font-bold text-xl text-foreground mb-2">Private 1-on-1</h3>
          <p className="text-muted-foreground text-sm">
            Coaching around your own goals, 60-90 min. In person in Berlin and Delhi, or online.
          </p>
        </div>
        <span className="font-bold text-xl text-foreground">€60-80</span>
        <Button variant="outline" asChild>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Schedule a private session</a>
        </Button>
      </CardContent>
    </Card>

    <p className="text-center text-sm text-muted-foreground mt-6">
      Kids Flow for ages 6-14 (60 min, €25) runs on request.{" "}
      <a href={KIDS_REQUEST_URL} className="text-primary font-medium hover:underline">Ask by email</a>
    </p>
  </div>
);
