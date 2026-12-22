/**
 * Booking links used by every "Book" button on the site.
 *
 * Group classes are booked in Magicline, private 1-on-1 sessions in Calendly.
 *
 * To connect Magicline, paste the "Studio Page Url" from
 * More > MySports > Administration > Studio profile between the quotes, e.g.
 * "https://www.mysports.com/studio/Z3lt...". While it is empty, all buttons
 * keep using Calendly.
 */
export const MAGICLINE_STUDIO_URL: string = "";

export const CALENDLY_URL = "https://calendly.com/vanshikabawa9/45min";

export const isMagiclineConnected = MAGICLINE_STUDIO_URL !== "";

export const CLASS_BOOKING_URL = isMagiclineConnected ? MAGICLINE_STUDIO_URL : CALENDLY_URL;

/**
 * The live schedule widget is identified by the part of the studio page URL
 * after /studio/. Studios with their own branded app have a different URL and
 * no widget, so this is null for them and only the booking link is shown.
 */
export const getStudioString = (studioUrl: string): string | null =>
  studioUrl.match(/^https:\/\/www\.mysports\.com\/studio\/([\w%=+-]+)/)?.[1] ?? null;

export const MAGICLINE_STUDIO_STRING = getStudioString(MAGICLINE_STUDIO_URL);
