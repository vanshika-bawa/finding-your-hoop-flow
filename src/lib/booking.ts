/**
 * Booking settings used across the site.
 *
 * Magicline is the only class schedule: Urban Sports Club and Wellhub members
 * book in their apps, and everyone else sends a request that is added to
 * Magicline by hand. Private 1-on-1 sessions are booked in Calendly.
 */
export const BOOKING_EMAIL = "Vanshika.bawa@findingyourflow.de";

export const CALENDLY_URL = "https://calendly.com/vanshikabawa9/45min";

/** Partner apps. Add the public studio page as `url` to turn a name into a link. */
export const PARTNER_APPS: { name: string; url?: string }[] = [
  { name: "Urban Sports Club" },
  { name: "Wellhub" },
];

export const GROUP_CLASSES = ["Hula Hoop - Beginners", "Hula Hoop - Advanced", "Yoga - Beginners"];

/** Kids sessions aren't in the class list, so they are arranged by email. */
export const KIDS_REQUEST_URL = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent("Kids Flow")}`;

/** Link to the booking page, optionally with a class already selected. */
export const bookingPath = (className?: string) =>
  className ? `/book?class=${encodeURIComponent(className)}` : "/book";

export interface ClassRequest {
  name: string;
  className: string;
  date: string;
  people: string;
}

/** An email to the studio with the request filled in. */
export const classRequestMailto = ({ name, className, date, people }: ClassRequest) => {
  const subject = `Class request: ${className}`;
  const body = [
    "Hi Vanshika,",
    "",
    "I'd like to join a class.",
    "",
    `Class: ${className}`,
    `Preferred date: ${date || "Any, please send me the next dates"}`,
    `Number of people: ${people}`,
    "",
    `Best, ${name}`,
  ].join("\r\n");
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
};
