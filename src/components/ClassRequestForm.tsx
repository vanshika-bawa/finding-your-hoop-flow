import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BOOKING_EMAIL, GROUP_CLASSES, classRequestMailto } from "@/lib/booking";

/** Opens the visitor's email app with a class request ready to send. */
export const ClassRequestForm = () => {
  const [searchParams] = useSearchParams();
  const requestedClass = searchParams.get("class") ?? "";
  const [request, setRequest] = useState({
    name: "",
    className: GROUP_CLASSES.includes(requestedClass) ? requestedClass : GROUP_CLASSES[0],
    date: "",
    people: "1",
  });

  const update = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setRequest((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = classRequestMailto(request);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-left w-full">
      <div>
        <Label htmlFor="request-class">Class</Label>
        <select
          id="request-class"
          name="className"
          value={request.className}
          onChange={update}
          className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base md:text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {GROUP_CLASSES.map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div>
        <Label htmlFor="request-name">Your name</Label>
        <Input id="request-name" name="name" value={request.name} onChange={update} autoComplete="name" required className="mt-1.5" />
      </div>
      <div className="grid grid-cols-[1fr_6rem] gap-4">
        <div>
          <Label htmlFor="request-date">Preferred date (optional)</Label>
          <Input id="request-date" name="date" type="date" value={request.date} onChange={update} className="mt-1.5 [color-scheme:dark]" />
        </div>
        <div>
          <Label htmlFor="request-people">People</Label>
          <Input id="request-people" name="people" type="number" min="1" max="10" value={request.people} onChange={update} required className="mt-1.5" />
        </div>
      </div>
      <Button type="submit" variant="flow" size="lg" className="w-full group">
        Request a spot <Send className="ml-2 group-hover:translate-x-1 transition-transform" />
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        This opens your email app with the request ready to send. Your spot is booked once I confirm by email.
        No email app? Write to <a href={`mailto:${BOOKING_EMAIL}`} className="text-primary hover:underline inline-block">{BOOKING_EMAIL}</a>.
      </p>
    </form>
  );
};
