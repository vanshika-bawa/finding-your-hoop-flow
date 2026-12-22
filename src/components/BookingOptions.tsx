import { ArrowRight, Calendar, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ClassSchedule } from "@/components/ClassSchedule";
import { CALENDLY_URL, CLASS_BOOKING_URL, MAGICLINE_STUDIO_STRING } from "@/lib/booking";

/** Group classes (Magicline) next to 1-on-1 sessions (Calendly), plus the live schedule. */
export const BookingOptions = () => (
  <div className="max-w-4xl mx-auto space-y-6">
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-background border-primary/40 shadow-glow">
        <CardContent className="p-6 md:p-8 flex flex-col h-full text-center items-center">
          <Users className="w-8 h-8 text-primary mb-4" />
          <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Group classes</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Choose a class, pick a date and reserve your spot online. Beginners welcome, hoops provided.
          </p>
          <Button variant="flow" size="lg" className="w-full mt-auto group" asChild>
            <a href={CLASS_BOOKING_URL} target="_blank" rel="noopener noreferrer">
              Book a class <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </a>
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-background border-border">
        <CardContent className="p-6 md:p-8 flex flex-col h-full text-center items-center">
          <Calendar className="w-8 h-8 text-primary mb-4" />
          <h3 className="font-heading font-bold text-2xl text-foreground mb-2">1-on-1 sessions</h3>
          <p className="text-muted-foreground text-sm mb-6">
            Personal coaching in Berlin, Delhi or online, or a free intro call to find out what suits you.
          </p>
          <Button variant="outline" size="lg" className="w-full mt-auto" asChild>
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Schedule a 1-on-1</a>
          </Button>
        </CardContent>
      </Card>
    </div>

    {MAGICLINE_STUDIO_STRING && <ClassSchedule studioString={MAGICLINE_STUDIO_STRING} />}
  </div>
);
