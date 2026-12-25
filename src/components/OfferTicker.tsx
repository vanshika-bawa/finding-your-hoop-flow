import { Link } from "react-router-dom";
import { NEW_YEAR_OFFER } from "@/lib/booking";

const message = `New Year offer: 4 hula hoop classes for ${NEW_YEAR_OFFER.price}`;
const saving = `${NEW_YEAR_OFFER.pricePerClass} per class instead of ${NEW_YEAR_OFFER.singlePrice}`;

/** One half of the running line. The second, identical half follows it so the loop has no gap. */
const Half = () => (
  <span className="flex shrink-0">
    {Array.from({ length: 6 }, (_, i) => (
      <span key={i} className="flex shrink-0 items-center whitespace-nowrap">
        <span className="px-4">{message}</span>
        <span>★</span>
        <span className="px-4">{saving}</span>
        <span>★</span>
      </span>
    ))}
  </span>
);

/** Running line above the menu. Remove it from the menu when the offer ends. */
export const OfferTicker = () => (
  <Link
    to="/"
    state={{ scrollTo: "offer" }}
    aria-label={`${message}. ${saving}.`}
    className="group flex h-8 items-center overflow-hidden bg-neon text-black text-sm font-bold"
  >
    <span aria-hidden="true" className="flex w-max animate-ticker group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:animate-none">
      <Half />
      <Half />
    </span>
  </Link>
);
