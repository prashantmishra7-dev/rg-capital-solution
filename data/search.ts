import type { SearchEntry } from "@/lib/search";

/** General pages offered by the site search. Loans, guides and FAQs are added automatically. */
export const searchPages: SearchEntry[] = [
  { type: "Page", title: "EMI Calculator", href: "/emi-calculator", summary: "Estimate your EMI, total interest and total repayment.", keywords: "emi calculate monthly instalment installment interest rate tenure amount lakh crore rupees" },
  { type: "Page", title: "Loan Eligibility", href: "/eligibility", summary: "The factors lenders commonly consider, and the documents to prepare.", keywords: "eligible criteria income salary credit score CIBIL documents age" },
  { type: "Page", title: "All Loan Categories", href: "/loans", summary: "Compare the loan categories we can help with.", keywords: "loans types compare list" },
  { type: "Page", title: "How It Works", href: "/how-it-works", summary: "What we do, how enquiries are handled and what the lender decides.", keywords: "process steps marketplace DSA" },
  { type: "Page", title: "Contact Us", href: "/contact-us", summary: "Make an enquiry, call, email or find our office.", keywords: "phone number mobile whatsapp email address location map hours enquiry form apply Vasai" },
  { type: "Page", title: "Customer Reviews", href: "/reviews", summary: "Read customer reviews or write your own.", keywords: "review reviews testimonial testimonials feedback rating ratings experience customers say write" },
  { type: "Page", title: "About Us", href: "/about-us", summary: "Our mission, values and role as a loan marketplace.", keywords: "company team who we are DSA" },
  { type: "Page", title: "Resources", href: "/blog", summary: "Plain-language guides on EMI, eligibility and loan documents.", keywords: "blog articles guides" },
  { type: "Page", title: "Frequently Asked Questions", href: "/faq", summary: "Answers to common questions about loans and our marketplace.", keywords: "faq faqs help" },
  { type: "Page", title: "Privacy Policy", href: "/privacy-policy", summary: "How we collect, use and protect personal information.", keywords: "data cookies personal information" },
  { type: "Page", title: "Terms and Conditions", href: "/terms-and-conditions", summary: "Terms governing the use of this website.", keywords: "legal" },
  { type: "Page", title: "Disclaimer", href: "/disclaimer", summary: "Our role and the limits of the information on this website.", keywords: "legal not a lender logos trademarks" },
];
