import { BOOKING_EMAIL } from "@/lib/booking";

/** Tells visitors that a form opens their email app, with a fallback address. */
export const EmailNote = ({ children }: { children?: React.ReactNode }) => (
  <p className="text-xs text-muted-foreground text-center">
    This opens your email app with everything filled in. Just press send. {children} No email app? Write to{" "}
    <a href={`mailto:${BOOKING_EMAIL}`} className="text-primary hover:underline inline-block">{BOOKING_EMAIL}</a>.
  </p>
);
