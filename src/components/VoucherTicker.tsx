import { Link } from "react-router-dom";
import { GIFT_VOUCHER } from "@/lib/booking";

const message = `Gift 4 hula hoop classes for ${GIFT_VOUCHER.price}`;
const deadline = "Limited time: order by 24 Dec, 15:00 for Christmas Eve";

/** One half of the running line. The second, identical half follows it so the loop has no gap. */
const Half = () => (
  <span className="flex shrink-0">
    {Array.from({ length: 6 }, (_, i) => (
      <span key={i} className="flex shrink-0 items-center whitespace-nowrap">
        <span className="px-4">{message}</span>
        <span>★</span>
        <span className="px-4">{deadline}</span>
        <span>★</span>
      </span>
    ))}
  </span>
);

/** Running line above the menu. The menu stops showing it once the Christmas deadline has passed. */
export const VoucherTicker = () => (
  <Link
    to="/"
    state={{ scrollTo: "voucher" }}
    aria-label={`${message}. ${deadline}.`}
    className="group flex h-8 items-center overflow-hidden bg-neon text-black text-sm font-bold"
  >
    <span aria-hidden="true" className="flex w-max animate-ticker group-hover:[animation-play-state:paused] group-focus-visible:[animation-play-state:paused] motion-reduce:animate-none">
      <Half />
      <Half />
    </span>
  </Link>
);
