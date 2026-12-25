/**
 * Classes, prices and booking settings used across the site.
 *
 * Magicline is the only class schedule: Urban Sports Club and Wellhub members
 * book in their apps, and everyone else sends an email request that is added
 * to Magicline by hand. Only private sessions are booked in Calendly.
 */
export const BOOKING_EMAIL = "Vanshika.bawa@findingyourflow.de";

export const CALENDLY_URL = "https://calendly.com/vanshikabawa9/45min";

/** Partner apps. Add the public studio page as `url` to turn a name into a link. */
export const PARTNER_APPS: { name: string; url?: string }[] = [
  { name: "Urban Sports Club" },
  { name: "Wellhub" },
];

export interface ClassInfo {
  name: string;
  description: string;
  highlights: string;
  duration: string;
  capacity: string;
  price: string;
}

/** Booked with the email request form. */
export const GROUP_CLASSES: ClassInfo[] = [
  {
    name: "Hula Hoop - Beginners",
    description: "Learn the basic moves, find your rhythm and build confidence with the hoop.",
    highlights: "On-body moves, rhythm and timing, body awareness",
    duration: "90 min",
    capacity: "8-12 people",
    price: "€35",
  },
  {
    name: "Hula Hoop - Advanced",
    description: "Take your flow further with smooth transitions and new tricks.",
    highlights: "Choreography, flow combinations, transitions, creative expression",
    duration: "90 min",
    capacity: "8-12 people",
    price: "€45",
  },
];

/** Private class, booked in Calendly. */
export const YOGA_CLASS: ClassInfo = {
  name: "Yoga - Beginners",
  description: "A gentle start to yoga in a private class. No experience needed.",
  highlights: "Basic poses, breath, body awareness",
  duration: "45 min",
  capacity: "Private",
  price: "€35",
};

/** Private hula hoop coaching. Its length, like the yoga class, must match the Calendly event. */
export const PRIVATE_COACHING = { duration: "45 min", price: "€45" };

/** Link to the booking page, optionally with a class already selected. */
export const bookingPath = (className?: string) =>
  className ? `/book?class=${encodeURIComponent(className)}` : "/book";

/** A link that opens the visitor's email app with a message to the studio. */
export const studioMailto = (subject: string, lines: string[] = []) => {
  const body = lines.length ? `&body=${encodeURIComponent(lines.join("\r\n"))}` : "";
  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}${body}`;
};

export const KIDS_REQUEST_URL = studioMailto("Kids Flow");

/** Group classes run on Saturdays until the dates can come from Magicline. */
const CLASS_WEEKDAY = 6;
const DATES_SHOWN = 8;
/** No group classes before this day (months count from 0, so 0 is January). */
const FIRST_CLASS_DAY = new Date(2027, 0, 16);

/** The next class dates after today, from the first class day on, e.g. "Sat, 16 Jan 2027". */
export const upcomingClassDates = (today = new Date()): string[] => {
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1);
  const from = tomorrow > FIRST_CLASS_DAY ? tomorrow : FIRST_CLASS_DAY;
  const daysUntilNext = (CLASS_WEEKDAY - from.getDay() + 7) % 7;
  return Array.from({ length: DATES_SHOWN }, (_, week) =>
    new Date(from.getFullYear(), from.getMonth(), from.getDate() + daysUntilNext + week * 7).toLocaleDateString(
      "en-GB",
      { weekday: "short", day: "numeric", month: "short", year: "numeric" },
    ),
  );
};

export interface ClassRequest {
  name: string;
  className: string;
  date: string;
  people: string;
}

export const classRequestMailto = ({ name, className, date, people }: ClassRequest) =>
  studioMailto(`Class request: ${className}`, [
    "Hi Vanshika,",
    "",
    "I'd like to join a class.",
    "",
    `Class: ${className}`,
    `Preferred date: ${date || "Any Saturday"}`,
    `Number of people: ${people}`,
    "",
    `Best, ${name}`,
  ]);

/** New Year offer, paid with PayPal on the order page and sent as a PDF voucher. */
export const NEW_YEAR_OFFER = {
  price: "€100",
  pricePerClass: "€25",
  /** What one Hula Hoop - Beginners class costs on its own. */
  singlePrice: GROUP_CLASSES[0].price,
  validUntil: "31 December 2029",
};

export const OFFER_REQUEST_URL = studioMailto("New Year offer", [
  "Hi Vanshika,",
  "",
  `I'd like to order the New Year offer: 4 hula hoop classes for ${NEW_YEAR_OFFER.price}.`,
  "",
  "Voucher for (my name, or who it's a gift for): ",
  "Send the PDF to (email): ",
]);

/**
 * PayPal payment link for the New Year offer (https://www.paypal.com/ncp/payment/...).
 * Its amount is set in PayPal and must match `NEW_YEAR_OFFER.price`. While this is
 * empty, the offer is ordered by email and Instagram only.
 */
export const PAYPAL_PAYMENT_URL: string = "";

export const canPayOnline = PAYPAL_PAYMENT_URL !== "";

/** Sent after paying, when the voucher needs another name or email address than the PayPal account. */
export const VOUCHER_DETAILS_URL = studioMailto("My voucher details", [
  "Hi Vanshika,",
  "",
  "I've just paid for the New Year offer.",
  "",
  "Name on the voucher: ",
  "Send the PDF to (email): ",
]);
