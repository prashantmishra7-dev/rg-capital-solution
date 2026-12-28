import type { Banner, HeroSlide, IconName, ProcessStep, Testimonial } from "@/types/content";

/**
 * Homepage carousel. Three slides; the first is the main promise of the site.
 * Keep highlights factual: no rates, approval claims, partner names or numbers
 * that have not been verified.
 */
export const heroSlides: HeroSlide[] = [
  {
    id: "discover",
    theme: "navy",
    eyebrow: "Loan marketplace for India",
    heading: "Find the right loan for your next move.",
    description:
      "Explore loan options, understand eligibility, and discover the next steps toward financing your personal or business goals.",
    primaryCta: { label: "Explore Loan Options", href: "/loans" },
    secondaryCta: { label: "Understand Eligibility", href: "/eligibility" },
    highlights: [
      { icon: "book", label: "Plain-language guides" },
      { icon: "calculator", label: "EMI calculator" },
      { icon: "scale", label: "Loan categories compared" },
    ],
    image: {
      src: "/images/photos/main-banner.png",
      alt: "A young professional smiling at her desk beside a laptop",
      width: 1080,
      height: 960,
      credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Skytech Aviation, https://unsplash.com/photos/7eSLtuTYmbU",
    },
  },
  {
    id: "home",
    theme: "teal",
    eyebrow: "Home loans",
    heading: "Plan the home you have been dreaming of.",
    description:
      "See how home loans work, what lenders usually look at, and what your monthly EMI could be, before you speak to anyone.",
    primaryCta: { label: "Explore Home Loans", href: "/loans/home-loan" },
    secondaryCta: { label: "Calculate Your EMI", href: "/emi-calculator" },
    highlights: [
      { icon: "clipboard", label: "Documents checklist" },
      { icon: "calculator", label: "EMI estimates" },
      { icon: "info", label: "Eligibility explained" },
    ],
    image: {
      src: "/images/photos/home-loan.png",
      alt: "A couple sitting among moving boxes in their new home, holding up the keys beside a small model house",
      width: 1080,
      height: 960,
      credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Vitaly Gariev, https://unsplash.com/photos/QpRjfYmGtbk",
    },
  },
  {
    id: "business",
    theme: "blue",
    eyebrow: "Business loans",
    heading: "Fuel the next stage of your business.",
    description:
      "Learn what business loans can fund and how lenders assess a business, then share your requirement with us to discuss next steps.",
    primaryCta: { label: "Explore Business Loans", href: "/loans/business-loan" },
    secondaryCta: { label: "Share Your Requirement", href: "/contact-us?loan=business-loan" },
    highlights: [
      { icon: "briefcase", label: "For the self-employed" },
      { icon: "file", label: "Documents explained" },
      { icon: "compass", label: "Guidance on next steps" },
    ],
    image: {
      src: "/images/photos/business-loan-discussion.png",
      alt: "A tailor at work on a sewing machine in his shop",
      width: 1080,
      height: 960,
      credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Carlos Torres, https://unsplash.com/photos/lFJJM6hmne4",
    },
  },
];

/** Homepage copy. Edit here, not in the components. */
export const homeContent = {
  trust: {
    eyebrow: "How we work",
    heading: "A marketplace that is clear about its role",
    intro:
      "We help you understand loan options and prepare for the conversation with a lender. The lender, not us, decides on approval, rates and terms.",
    points: [
      {
        icon: "compass",
        title: "We explain options",
        description: "Plain-language guides to loan categories, eligibility factors and documents, so you know what to expect.",
      },
      {
        icon: "handshake",
        title: "We connect, where applicable",
        description: "If a category suits your need, we can introduce your enquiry to a relevant lending partner we work with.",
      },
      {
        icon: "landmark",
        title: "Lenders decide",
        description: "Approval, loan amount, interest rate, fees and terms are decided solely by the lending institution.",
      },
    ] as { icon: IconName; title: string; description: string }[],
    credentialsNote:
      "Company registration details and the names of our lending partners will be published here once verified.",
  },
  categories: {
    eyebrow: "Loan categories",
    heading: "Start with what you need the money for",
    intro: "Each category page explains typical uses, eligibility considerations and the documents lenders commonly request.",
  },
  howItWorks: {
    eyebrow: "How it works",
    heading: "Four steps from first question to next step",
    intro: "Making an enquiry does not commit you to anything, and it is not a loan application.",
  },
  emiPreview: {
    eyebrow: "EMI calculator",
    heading: "See what a loan could cost each month",
    intro:
      "Adjust the amount, rate and tenure to estimate your monthly instalment and the total interest. The starting values are illustrative, not an offer.",
  },
  whyUs: {
    eyebrow: "Why people use us",
    heading: "Less jargon, clearer next steps",
    points: [
      { icon: "book", title: "Information before enquiry", description: "Understand the basics of a loan category before speaking to anyone." },
      { icon: "clipboard", title: "Document readiness", description: "Know which documents lenders commonly ask for, so you can prepare in advance." },
      { icon: "calculator", title: "Affordability first", description: "Estimate EMIs and total cost so you can borrow within your means." },
      { icon: "shield", title: "Honest about limits", description: "No promises of approval or lowest rates. We tell you who decides what." },
    ] as { icon: IconName; title: string; description: string }[],
  },
  resources: {
    eyebrow: "Resources",
    heading: "Guides to help you borrow with confidence",
  },
  faq: {
    eyebrow: "FAQs",
    heading: "Common questions, answered directly",
    ids: ["what-is-marketplace", "who-decides", "eligibility-guarantee", "emi-meaning", "enquiry-next"],
  },
  finalCta: {
    heading: "Ready to explore your loan options?",
    description: "Browse loan categories or tell us what you need. We will explain the options and the next steps clearly.",
    primaryCta: { label: "Explore Loan Options", href: "/loans" },
    secondaryCta: { label: "Contact Us", href: "/contact-us" },
  },
};

export const marketplaceSteps: ProcessStep[] = [
  { icon: "search", title: "Explore loan categories", description: "Review the categories we cover and what each is typically used for." },
  { icon: "clipboard", title: "Review eligibility considerations", description: "Understand the factors lenders usually assess and the documents you may need." },
  { icon: "send", title: "Submit an enquiry", description: "Share your requirement with us. This is not a loan application and carries no obligation." },
  { icon: "handshake", title: "Understand the next steps", description: "Where suitable, we explain how to proceed with a relevant lending partner, who makes the final decision." },
];

export const howItWorksContent = {
  banner: {
    eyebrow: "How It Works",
    heading: "From loan discovery to the lender's decision",
    description:
      "See what we do at each stage, what information you may need, and which decisions rest with the lending institution.",
    primaryCta: { label: "Explore Loan Options", href: "/loans" },
    theme: "light",
  } satisfies Banner,
  roles: {
    we: [
      "Explain loan categories, common eligibility factors and documentation in plain language.",
      "Understand your requirement when you make an enquiry.",
      "Where applicable, introduce your enquiry to a relevant lending partner we work with.",
      "Explain the next steps and answer general questions along the way.",
    ],
    lender: [
      "Assesses your application, documents and credit history.",
      "Decides whether to approve the loan and the amount.",
      "Sets the interest rate, fees, tenure and other terms.",
      "Issues the Key Fact Statement and loan agreement and disburses the loan.",
    ],
  },
  information: [
    "The purpose of the loan and the approximate amount you need.",
    "Your employment type and approximate monthly income.",
    "Your city, so we can understand which partners may be relevant.",
    "For secured loans, basic details of the property or asset.",
  ],
  enquiryHandling: [
    { title: "We receive your enquiry", description: "Your details are used only to respond to your enquiry, as described in our Privacy Policy." },
    { title: "We contact you", description: "A team member contacts you to understand your requirement and answer questions." },
    { title: "We explain suitable options", description: "We explain categories and, where applicable, lending partners that may fit your need." },
    { title: "You decide whether to proceed", description: "If you choose to proceed, you apply with the lender through its own process." },
  ],
};

export const aboutContent = {
  banner: {
    eyebrow: "About Us",
    heading: "Making loan options easier to understand",
    description:
      "RG Capital Solution exists to give borrowers clear, honest information before they commit to a loan, and a straightforward way to take the next step.",
    primaryCta: { label: "Explore Loan Options", href: "/loans" },
    image: {
      src: "/images/about/about-banner.svg",
      alt: "Illustration of two people talking across a table with documents between them",
      width: 640,
      height: 520,
      credit: "Original placeholder illustration. Replace with licensed photography of the team or a customer conversation.",
    },
    imagePosition: "right",
    theme: "navy",
  } satisfies Banner,
  mission:
    "To help people and businesses in India understand their loan options clearly, so they can make informed borrowing decisions.",
  vision:
    "A lending journey in which every borrower knows what they are applying for, what it will cost, and who is responsible for each decision.",
  values: [
    { icon: "eye", title: "Transparency", description: "We are clear about our role, our limits and who decides what." },
    { icon: "users", title: "Customer first", description: "We start from the customer's need, not from a product to sell." },
    { icon: "shield", title: "Responsibility", description: "We encourage borrowing that fits the customer's ability to repay." },
    { icon: "book", title: "Clarity", description: "We explain financial terms in plain language without hype." },
  ] as { icon: IconName; title: string; description: string }[],
  philosophy: [
    "Information comes before enquiry. Our guides and calculators are free to use without sharing personal details.",
    "We do not promise approvals, rates or timelines, because those depend on the lender.",
    "We ask only for the information needed to respond to an enquiry.",
  ],
  businessModel:
    "RG Capital Solution operates as a loan marketplace and direct selling agent (DSA). Direct selling agents are usually paid by the lending partner, not the customer. Details of our own arrangements and any customer fees will be published here once confirmed.",
};

/**
 * Customer reviews, shown on the homepage and the /reviews page.
 * Customers write them with the form on /reviews; each one arrives by email with a
 * ready-made line to paste here after you check it. Add only genuine reviews whose
 * customers agreed to publication, with `verified: true`, and don't change their words.
 * Newest first. Example:
 *   { id: "rev-20261228-a1b2c3", quote: "…their words…", name: "Priya S.", context: "Home Loan, Vasai", rating: 5, verified: true },
 */
export const testimonials: Testimonial[] = [];
