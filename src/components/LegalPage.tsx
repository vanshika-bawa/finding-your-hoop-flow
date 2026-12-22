import { Navigation } from "@/components/ui/navigation";
import { Footer } from "@/components/Footer";
import { BOOKING_EMAIL } from "@/lib/booking";
import { LEGAL } from "@/lib/legal";

export const LegalPage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="min-h-screen bg-background">
    <Navigation />
    <main className="pt-28 pb-16">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-8 break-words">{title}</h1>
          <div className="space-y-8">{children}</div>
        </div>
      </div>
    </main>
    <Footer />
  </div>
);

export const LegalSection = ({ heading, children }: { heading: string; children: React.ReactNode }) => (
  <section>
    <h2 className="font-heading font-semibold text-xl text-foreground mb-2">{heading}</h2>
    <div className="space-y-3 text-muted-foreground leading-relaxed">{children}</div>
  </section>
);

export const LegalLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="text-primary hover:underline break-words">{children}</a>
);

export const OwnerAddress = () => (
  <p>
    {LEGAL.name}<br />
    findingyourflow<br />
    {LEGAL.street}<br />
    {LEGAL.city}<br />
    Germany
  </p>
);

export const OwnerContact = () => (
  <p>
    E-Mail: <LegalLink href={`mailto:${BOOKING_EMAIL}`}>{BOOKING_EMAIL}</LegalLink>
    {LEGAL.phone && (
      <>
        <br />
        Telefon / Phone: <LegalLink href={`tel:${LEGAL.phone.replace(/[^+\d]/g, "")}`}>{LEGAL.phone}</LegalLink>
      </>
    )}
  </p>
);
