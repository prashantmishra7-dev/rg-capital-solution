import type { Lender } from "@/types/content";

/**
 * Banks and NBFCs shown in the homepage logo strip.
 *
 * IMPORTANT: bank names and logos are registered trademarks. Before the site
 * goes live, keep only lenders the business has an active arrangement with,
 * and get each lender's written permission (and its official logo files) to
 * display its brand. Until then `lendersConfirmed` stays false and the strip
 * shows the trademark notice below the logos.
 *
 * To use an official logo: put the file in `public/images/lenders/` (SVG or
 * a transparent PNG about 160 × 48 px) and set `logo` to its path. Without a
 * `logo`, a neutral text wordmark is shown.
 */
export const lendersConfirmed = false;

export const lenders: Lender[] = [
  { name: "HDFC Bank", wordmark: "HDFC Bank", kind: "bank", logo: "/images/lenders/hdfc-bank.png" },
  { name: "State Bank of India", wordmark: "SBI", kind: "bank", logo: "/images/lenders/sbi.png" },
  { name: "Axis Bank", wordmark: "Axis Bank", kind: "bank", logo: "/images/lenders/axis-bank.png" },
  { name: "ICICI Bank", wordmark: "ICICI Bank", kind: "bank", logo: "/images/lenders/icici-bank.png" },
  { name: "Kotak Mahindra Bank", wordmark: "Kotak", kind: "bank", logo: "/images/lenders/kotak.png" },
  { name: "Bank of Baroda", wordmark: "Bank of Baroda", kind: "bank" },
  { name: "Punjab National Bank", wordmark: "PNB", kind: "bank", logo: "/images/lenders/pnb.png" },
  { name: "Union Bank of India", wordmark: "Union Bank", kind: "bank", logo: "/images/lenders/union-bank.png" },
  { name: "IDFC FIRST Bank", wordmark: "IDFC FIRST", kind: "bank", logo: "/images/lenders/idfc-first-bank.png" },
  { name: "IndusInd Bank", wordmark: "IndusInd", kind: "bank", logo: "/images/lenders/indusind-bank.png" },
  { name: "Yes Bank", wordmark: "YES Bank", kind: "bank", logo: "/images/lenders/yes-bank.png" },
  { name: "Bajaj Finance", wordmark: "Bajaj Finance", kind: "nbfc", logo: "/images/lenders/bajaj-finance.png" },
  { name: "Tata Capital", wordmark: "Tata Capital", kind: "nbfc", logo: "/images/lenders/tata-capital.png" },
  { name: "Aditya Birla Capital", wordmark: "Aditya Birla Capital", kind: "nbfc", logo: "/images/lenders/aditya-birla-capital.png" },
  { name: "L&T Finance", wordmark: "L&T Finance", kind: "nbfc", logo: "/images/lenders/lt-finance.png" },
  { name: "Piramal Finance", wordmark: "Piramal Finance", kind: "nbfc", logo: "/images/lenders/piramal-finance.png" },
  { name: "Poonawalla Fincorp", wordmark: "Poonawalla", kind: "nbfc", logo: "/images/lenders/poonawalla-fincorp.png" },
  { name: "Hero FinCorp", wordmark: "Hero FinCorp", kind: "nbfc", logo: "/images/lenders/hero-fincorp.png" },
];

export const lendersContent = {
  eyebrow: "Banks and NBFCs",
  heading: "Options from leading banks and NBFCs",
  intro: "We help you understand and approach suitable lenders. The lender makes every credit decision.",
  /** Shown under the logos while `lendersConfirmed` is false, and on the Disclaimer page. */
  trademarkNotice:
    "Lender names and logos are trademarks of their respective owners and are shown only to identify banks and NBFCs that operate in India. RG Capital Solution is independent. It is not currently a partner or authorised agent of these lenders, and they have not sponsored or endorsed this website. Showing a name or logo does not mean that a loan from that lender is available through us.",
};
