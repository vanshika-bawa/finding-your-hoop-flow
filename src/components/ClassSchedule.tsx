import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Live class schedule. Magicline is only contacted once the visitor asks for it.
 * The widget runs in its own page (public/class-schedule.html) so its styles and
 * global state can't clash with the site when visitors change pages.
 */
export const ClassSchedule = ({ studioString }: { studioString: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!isOpen) {
    return (
      <div className="rounded-2xl border border-border bg-background p-8 text-center">
        <CalendarDays className="w-8 h-8 text-primary mx-auto mb-4" />
        <h3 className="font-heading font-bold text-xl text-foreground mb-2">This week's classes</h3>
        <p className="text-sm text-muted-foreground mb-6">See days, times and free spots right here.</p>
        <Button variant="outline" onClick={() => setIsOpen(true)}>Show live schedule</Button>
        <p className="text-xs text-muted-foreground mt-4">
          Opening the schedule loads content from Magicline, our booking provider.
        </p>
      </div>
    );
  }

  return (
    <iframe
      src={`class-schedule.html?${studioString}`}
      title="Live class schedule"
      className="block w-full h-[640px] md:h-[760px] rounded-2xl border border-border bg-white"
    />
  );
};
