/**
 * Business details for the legal notice (Impressum) and privacy policy.
 *
 * The two pages and their footer links appear only once `name`, `street` and
 * `city` are filled in, and the VAT note once `vatStatus` is. Never add the personal tax number
 * (Steuernummer) or tax ID here: they don't belong on a public page.
 */
export interface LegalDetails {
  /** Full first and last name of the owner. */
  name: string;
  /** Street and number. A PO box is not enough. */
  street: string;
  /** Postcode and city. */
  city: string;
  /** Optional second quick contact next to the email address. */
  phone?: string;
  /** USt-IdNr. (DE + 9 digits), only if one was issued. */
  vatId?: string;
  /** Wirtschafts-Identifikationsnummer with its suffix, e.g. DE123456789-00001. */
  businessId?: string;
  /** "small-business" = Kleinunternehmer (§ 19 UStG), "standard" = charges VAT. */
  vatStatus?: "small-business" | "standard";
}

export const LEGAL: LegalDetails = {
  name: "Vanshika Bawa",
  street: "Nogatstr. 21",
  city: "12051 Berlin",
  phone: "+49 178 3012658",
  businessId: "DE465668745-00001",
  vatStatus: "small-business",
};

export const legalReady = Boolean(LEGAL.name && LEGAL.street && LEGAL.city);

/** Shown with the prices. Small businesses must not write "incl. VAT". */
export const PRICE_NOTE = {
  "small-business": "All prices are final prices. No VAT is charged under § 19 UStG (small business rule).",
  standard: "All prices are final prices and include VAT.",
};
