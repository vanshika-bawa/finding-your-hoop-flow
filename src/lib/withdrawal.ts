import { BOOKING_EMAIL } from "@/lib/booking";

export interface Withdrawal {
  name: string;
  email: string;
  order: string;
}

export const withdrawalStatement = ({ name, order }: Withdrawal) =>
  `I, ${name}, hereby withdraw from my contract: ${order}.`;

/** Berlin time, e.g. "2 January 2027 at 14:05:09 CET". */
export const berlinTime = (date = new Date()) =>
  date.toLocaleString("en-GB", { timeZone: "Europe/Berlin", dateStyle: "long", timeStyle: "long" });

/**
 * Emails the withdrawal to the studio, with a copy to the customer as the
 * acknowledgement of receipt that § 356a BGB asks for. Throws if it wasn't accepted.
 */
export const sendWithdrawal = async (withdrawal: Withdrawal, sentAt: string) => {
  const response = await fetch(`https://formsubmit.co/ajax/${BOOKING_EMAIL}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: "Widerruf eingegangen / Withdrawal received",
      _template: "table",
      _cc: withdrawal.email,
      _replyto: withdrawal.email,
      Statement: withdrawalStatement(withdrawal),
      Name: withdrawal.name,
      Email: withdrawal.email,
      Order: withdrawal.order,
      "Received at": sentAt,
      Note: "This confirms that findingyourflow received this withdrawal.",
    }),
  });
  const result = await response.json();
  if (!response.ok || String(result.success) !== "true") throw new Error(result.message ?? "Not sent");
};
