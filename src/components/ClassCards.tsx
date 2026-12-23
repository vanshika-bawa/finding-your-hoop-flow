import { Link } from "react-router-dom";
import { Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CALENDLY_URL, GROUP_CLASSES, KIDS_REQUEST_URL, PRIVATE_COACHING, YOGA_CLASS, bookingPath, type ClassInfo } from "@/lib/booking";
import { LEGAL, PRICE_NOTE } from "@/lib/legal";

const ClassCard = ({ info, children }: { info: ClassInfo; children: React.ReactNode }) => (
  <Card className="bg-card border-border hover:border-primary/40 transition-colors duration-300">
    <CardContent className="p-6 flex flex-col h-full">
      <h3 className="font-heading font-bold text-xl text-foreground mb-2">{info.name}</h3>
      <p className="text-muted-foreground text-sm mb-3">{info.description}</p>
      <p className="text-muted-foreground text-sm mb-5">
        <span className="text-foreground font-medium">You'll practise:</span> {info.highlights}
      </p>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground mt-auto mb-5">
        <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{info.duration}</span>
        <span className="flex items-center gap-1.5"><Users className="w-4 h-4" />{info.capacity}</span>
        <span className="font-bold text-xl text-foreground ml-auto">{info.price}</span>
      </div>
      {children}
    </CardContent>
  </Card>
);

/** Group classes are booked by email, private yoga and coaching in Calendly. */
export const ClassCards = () => (
  <div className="max-w-5xl mx-auto">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {GROUP_CLASSES.map((info) => (
        <ClassCard key={info.name} info={info}>
          <Button variant="flow" className="w-full" asChild>
            <Link to={bookingPath(info.name)} aria-label={`Book ${info.name}`}>Book this class</Link>
          </Button>
        </ClassCard>
      ))}
      <ClassCard info={YOGA_CLASS}>
        <Button variant="flow" className="w-full" asChild>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Schedule a private class</a>
        </Button>
      </ClassCard>
    </div>

    <Card className="mt-6 bg-card border-border">
      <CardContent className="p-6 flex flex-col md:flex-row md:items-center gap-5">
        <div className="flex-1">
          <h3 className="font-heading font-bold text-xl text-foreground mb-2">Private hula hoop coaching</h3>
          <p className="text-muted-foreground text-sm">
            1-on-1 around your own goals, {PRIVATE_COACHING.duration}. In person in Berlin and Delhi, or online.
          </p>
        </div>
        <span className="font-bold text-xl text-foreground">{PRIVATE_COACHING.price}</span>
        <Button variant="outline" asChild>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Schedule a private session</a>
        </Button>
      </CardContent>
    </Card>

    <p className="text-center text-sm text-muted-foreground mt-6">
      Kids Flow for ages 6-14 (60 min, €25) runs on request.{" "}
      <a href={KIDS_REQUEST_URL} className="text-primary font-medium hover:underline">Ask by email</a>
    </p>
    {LEGAL.vatStatus && (
      <p className="text-center text-xs text-muted-foreground mt-2">{PRICE_NOTE[LEGAL.vatStatus]}</p>
    )}
  </div>
);
