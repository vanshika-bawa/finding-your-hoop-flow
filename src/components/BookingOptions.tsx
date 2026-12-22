import { Fragment } from "react";
import { Calendar, Smartphone, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ClassRequestForm } from "@/components/ClassRequestForm";
import { CALENDLY_URL, PARTNER_APPS } from "@/lib/booking";

/** Group class requests next to partner app bookings and 1-on-1 sessions. */
export const BookingOptions = () => (
  <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
    <Card className="bg-background border-primary/40 shadow-glow md:row-span-2">
      <CardContent className="p-6 md:p-8 flex flex-col items-center text-center">
        <Users className="w-8 h-8 text-primary mb-4" />
        <h3 className="font-heading font-bold text-2xl text-foreground mb-2">Group classes</h3>
        <p className="text-muted-foreground text-sm mb-6">Beginners welcome, hoops provided.</p>
        <ClassRequestForm />
      </CardContent>
    </Card>

    <Card className="bg-background border-border">
      <CardContent className="p-6 md:p-8 flex flex-col items-center text-center h-full justify-center">
        <Smartphone className="w-8 h-8 text-primary mb-4" />
        <h3 className="font-heading font-bold text-xl text-foreground mb-2">Urban Sports Club or Wellhub?</h3>
        <p className="text-muted-foreground text-sm">
          Members book their class directly in the{" "}
          {PARTNER_APPS.map(({ name, url }, i) => (
            <Fragment key={name}>
              {i > 0 && " or "}
              {url ? (
                <a href={url} target="_blank" rel="noopener noreferrer" className="text-primary font-medium hover:underline">{name}</a>
              ) : (
                <span className="text-foreground font-medium">{name}</span>
              )}
            </Fragment>
          ))}{" "}
          app.
        </p>
      </CardContent>
    </Card>

    <Card className="bg-background border-border">
      <CardContent className="p-6 md:p-8 flex flex-col items-center text-center h-full justify-center">
        <Calendar className="w-8 h-8 text-primary mb-4" />
        <h3 className="font-heading font-bold text-xl text-foreground mb-2">1-on-1 sessions</h3>
        <p className="text-muted-foreground text-sm mb-6">
          Personal coaching in Berlin, Delhi or online, or a free intro call.
        </p>
        <Button variant="outline" size="lg" className="w-full" asChild>
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">Schedule a 1-on-1</a>
        </Button>
      </CardContent>
    </Card>
  </div>
);
