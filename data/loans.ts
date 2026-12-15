import type { LoanCategory, LoanDetail } from "@/types/content";

/**
 * Loan categories.
 *
 * IMPORTANT: `status: "confirmed"` controls what the public sees. Only mark a
 * category as confirmed once the business has confirmed it is authorised and
 * prepared to facilitate that product with at least one lending partner, and
 * a matching entry exists in `loanDetails` below.
 *
 * The nine categories below were confirmed by the business owner on
 * 2026-12-14. Lending-partner arrangements for each still need to be in
 * place before launch.
 */
export const loanCategories: LoanCategory[] = [
  {
    slug: "personal-loan",
    illustration: "/images/loans/personal-loan.svg",
    name: "Personal Loan",
    shortName: "Personal",
    status: "confirmed",
    audience: "individual",
    icon: "user",
    order: 1,
    featured: true,
    summary:
      "An unsecured loan for personal needs, repaid in fixed monthly instalments. Lenders mainly look at your income, repayment history and existing obligations.",
    useCases: ["Planned expenses such as a wedding or travel", "Home repairs and furnishing", "Consolidating higher-cost debt"],
    eligibilityHighlights: ["Stable, verifiable income", "Credit history and existing EMIs", "Age and residence criteria set by the lender"],
  },
  {
    slug: "home-loan",
    illustration: "/images/loans/home-loan.svg",
    name: "Home Loan",
    shortName: "Home",
    status: "confirmed",
    audience: "individual",
    icon: "home",
    order: 3,
    featured: true,
    summary:
      "Long-tenure financing to buy, build or extend a home, secured against the property. Your own contribution, the property's legal standing and your repayment capacity all matter.",
    useCases: ["Buying a ready or under-construction home", "Constructing on a plot you own", "Extending or improving your home"],
    eligibilityHighlights: ["Repayment capacity over a long tenure", "Down payment from your own funds", "Clear title and approved property documents"],
  },
  {
    slug: "business-loan",
    illustration: "/images/loans/business-loan.svg",
    name: "Business Loan",
    shortName: "Business",
    status: "confirmed",
    audience: "business",
    icon: "briefcase",
    order: 2,
    featured: true,
    summary:
      "Financing for proprietors, partnerships and companies to expand, buy equipment or manage cash flow. Lenders review business vintage, turnover, profitability and banking.",
    useCases: ["Expanding premises or opening a new outlet", "Buying machinery or equipment", "Meeting seasonal working-capital needs"],
    eligibilityHighlights: ["Years in business and registrations", "Turnover, profit and tax filings", "Bank statements and existing borrowings"],
  },
  {
    slug: "loan-against-property",
    illustration: "/images/loans/loan-against-property.svg",
    name: "Loan Against Property",
    shortName: "LAP",
    status: "confirmed",
    audience: "individual",
    icon: "building",
    order: 4,
    summary:
      "A secured loan raised by mortgaging residential or commercial property you own. The loan amount depends on the property's assessed value and your repayment capacity.",
    useCases: ["Funding business growth", "Large planned personal expenses", "Restructuring existing borrowings"],
    eligibilityHighlights: ["Clear ownership and title of the property", "Lender's valuation of the property", "Income to support repayments"],
  },
  {
    slug: "commercial-property-purchase",
    illustration: "/images/loans/commercial-property-purchase.svg",
    name: "Purchase of Commercial Property",
    shortName: "Commercial property",
    phrase: "a commercial property purchase",
    status: "confirmed",
    audience: "business",
    icon: "store",
    order: 5,
    summary:
      "Financing to buy a shop, office or other commercial premises, secured against the property being bought. Lenders weigh your income or business cash flow, your own contribution and the property's title and value.",
    useCases: ["Buying an office or shop for your business", "Purchasing commercial premises you currently rent", "Investing in a commercial unit"],
    eligibilityHighlights: ["Income or business cash flow to support repayments", "Own contribution towards the purchase price", "Clear title and approvals for the property"],
  },
  {
    slug: "project-funding",
    illustration: "/images/loans/project-funding.svg",
    name: "Project Funding",
    shortName: "Project funding",
    phrase: "project funding",
    status: "confirmed",
    audience: "business",
    icon: "hardhat",
    order: 6,
    summary:
      "Structured financing for a defined project, such as a new plant, a construction or real-estate project, or a major expansion. Lenders assess the project's viability, the promoters and the planned cash flows.",
    useCases: ["Setting up a new manufacturing unit", "Construction or real-estate development", "Large expansion or capacity projects"],
    eligibilityHighlights: ["Detailed project report and cost estimates", "Promoters' contribution and track record", "Projected cash flows and approvals"],
  },
  {
    slug: "car-loan",
    illustration: "/images/loans/car-loan.svg",
    name: "Car Loan",
    shortName: "Car",
    status: "confirmed",
    audience: "individual",
    icon: "car",
    order: 7,
    summary:
      "Financing to buy a new or used car, usually secured by the car itself through hypothecation. Lenders look at your income, credit history and the vehicle's price.",
    useCases: ["Buying a new car", "Buying a used or pre-owned car", "Upgrading your current car"],
    eligibilityHighlights: ["Stable, verifiable income", "Credit history and existing EMIs", "Vehicle details and on-road price"],
  },
  {
    slug: "overdraft-cash-credit",
    illustration: "/images/loans/overdraft-cash-credit.svg",
    name: "Overdraft and Cash Credit (OD/CC)",
    shortName: "OD/CC",
    phrase: "an OD/CC limit",
    status: "confirmed",
    audience: "business",
    icon: "banknote",
    order: 8,
    summary:
      "Working-capital limits that let a business draw funds as needed up to a sanctioned limit, with interest generally charged on the amount used. Lenders review turnover, banking and the security offered.",
    useCases: ["Buying stock and raw material", "Bridging the gap until customers pay", "Managing day-to-day business expenses"],
    eligibilityHighlights: ["Business turnover and banking conduct", "Stock and receivables statements", "Security or collateral offered"],
  },
  {
    slug: "machinery-loan",
    illustration: "/images/loans/machinery-loan.svg",
    name: "Machinery Loan",
    shortName: "Machinery",
    status: "confirmed",
    audience: "business",
    icon: "factory",
    order: 9,
    summary:
      "Financing to buy new or used machinery and equipment for your business, often secured by the machinery itself. Lenders review the business, the supplier quotation and your repayment capacity.",
    useCases: ["Buying new production machinery", "Upgrading or replacing old equipment", "Adding capacity for new orders"],
    eligibilityHighlights: ["Business vintage and turnover", "Supplier quotation or proforma invoice", "Banking conduct and existing borrowings"],
  },
];

const RATE_NOTE =
  "Interest rates, processing fees and other charges are set by each lending institution and depend on your profile. We will publish figures here only after verifying them with a lending partner.";

const commonKyc = {
  title: "Identity and address (KYC)",
  items: [
    "PAN card",
    "Aadhaar or another officially valid document for address proof",
    "Recent passport-size photograph",
  ],
};

export const loanDetails: LoanDetail[] = [
  {
    slug: "personal-loan",
    reviewedOn: "2026-10-12",
    banner: {
      eyebrow: "Personal Loan",
      heading: "A personal loan, with the details explained up front",
      description:
        "Understand how unsecured personal loans work, what lenders usually look at, and which documents to keep ready before you make an enquiry.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=personal-loan" },
      secondaryCta: { label: "Calculate your EMI", href: "/emi-calculator" },
      image: {
        src: "/images/photos/personal-loan.jpg",
        alt: "A hand holding a fan of Indian 500-rupee notes",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Dileesh Kumar, https://unsplash.com/photos/dBpPQnKhC7U",
      },
      imagePosition: "right",
      theme: "light",
    },
    definition: {
      term: "What is a personal loan?",
      meaning:
        "A personal loan is an unsecured loan, meaning you do not pledge an asset as security. You receive a lump sum and repay it, with interest, in equated monthly instalments (EMIs) over an agreed tenure.",
    },
    overview: [
      "Because there is no collateral, lenders rely heavily on your income, employment stability and credit history to decide whether to lend and on what terms.",
      "Personal loans are typically used for planned expenses. Before borrowing, it helps to check that the EMI fits comfortably within your monthly budget alongside existing commitments.",
    ],
    useCases: [
      { title: "Planned life events", description: "Weddings, travel or other large expenses you can plan for in advance." },
      { title: "Home improvement", description: "Repairs, renovation or furnishing that you prefer not to fund from savings." },
      { title: "Debt consolidation", description: "Replacing several higher-cost borrowings with a single EMI, where the overall cost works out lower." },
    ],
    eligibility: [
      { title: "Income and employment", description: "Salaried applicants are usually assessed on net monthly salary and employer; self-employed applicants on income tax returns and business continuity." },
      { title: "Credit history", description: "Lenders review your credit report and score for past repayment behaviour, recent enquiries and current borrowings." },
      { title: "Existing obligations", description: "Your current EMIs and credit card dues are compared with income to judge how much more you can comfortably repay." },
      { title: "Age and residence", description: "Each lender sets minimum and maximum age limits and may have location or residence requirements." },
    ],
    documents: [
      commonKyc,
      {
        title: "Income proof (salaried)",
        items: ["Recent salary slips", "Bank statements showing salary credits", "Form 16 or income tax returns, where requested"],
      },
      {
        title: "Income proof (self-employed)",
        items: ["Income tax returns with computation of income", "Business bank statements", "Proof of business existence"],
      },
    ],
    process: [
      { title: "Check your budget", description: "Use the EMI calculator to find a repayment amount you are comfortable with.", icon: "calculator" },
      { title: "Share your requirement", description: "Tell us the amount and purpose through the enquiry form.", icon: "send" },
      { title: "Discuss suitable options", description: "We explain the categories and lending partners that may suit your profile.", icon: "handshake" },
      { title: "Apply with the lender", description: "The lender verifies your documents and makes the final decision.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing and other charges", value: "", verified: false }],
    calculator: { principal: 300000, annualRate: 12, tenureMonths: 36, minPrincipal: 10000, maxPrincipal: 5000000, maxTenureMonths: 84 },
    faqs: [
      {
        id: "pl-collateral",
        question: "Do I need collateral for a personal loan?",
        answer: "Personal loans are generally unsecured, so collateral is not usually required. The lender relies instead on your income and credit history. Some lenders may ask for a co-applicant in specific cases.",
      },
      {
        id: "pl-amount",
        question: "How much can I borrow?",
        answer: "The amount depends on the lender's assessment of your income, existing EMIs and credit history. There is no single figure that applies to everyone, and the lender decides the final amount.",
      },
      {
        id: "pl-prepay",
        question: "Can I repay a personal loan early?",
        answer: "Many lenders allow part-prepayment or foreclosure, sometimes with a charge. Check the lender's Key Fact Statement and loan agreement for the exact terms before you sign.",
      },
    ],
    relatedSlugs: ["business-loan", "loan-against-property"],
    relatedArticleSlugs: ["how-emi-is-calculated", "credit-score-and-loan-eligibility"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Personal Loan: Eligibility, Documents and EMI",
      description:
        "Understand how personal loans work in India, common eligibility factors, documents lenders usually ask for, and how to estimate your EMI before you enquire.",
      path: "/loans/personal-loan",
      keywords: ["personal loan eligibility", "personal loan documents", "personal loan EMI"],
    },
  },
  {
    slug: "home-loan",
    reviewedOn: "2026-10-12",
    banner: {
      eyebrow: "Home Loan",
      heading: "Plan your home loan with a clear view of each step",
      description:
        "Learn how home loans are assessed, what your own contribution typically covers, and which property and income documents lenders usually review.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=home-loan" },
      secondaryCta: { label: "Estimate your EMI", href: "/emi-calculator" },
      image: {
        src: "/images/photos/home-loan.jpg",
        alt: "A smiling couple moving into their new home, one holding up the house keys",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Vitaly Gariev, https://unsplash.com/photos/x8l4lN6-xd0",
      },
      imagePosition: "right",
      theme: "navy",
    },
    definition: {
      term: "What is a home loan?",
      meaning:
        "A home loan is a secured loan used to buy, construct or extend a residential property. The property itself is mortgaged to the lender until the loan is fully repaid.",
    },
    overview: [
      "Home loans usually have long tenures, so even a small difference in interest rate can change the total amount you repay. Comparing the overall cost, not only the EMI, is important.",
      "Lenders generally finance a portion of the property's value and expect you to fund the rest from your own savings. They also check that the property has clear title and the necessary approvals.",
    ],
    useCases: [
      { title: "Buying a home", description: "Purchase of a ready-to-move-in or under-construction residential property." },
      { title: "Construction", description: "Building a house on a plot you already own, usually disbursed in stages." },
      { title: "Extension or improvement", description: "Adding space to, or improving, an existing home, subject to the lender's policy." },
    ],
    eligibility: [
      { title: "Repayment capacity", description: "Your income, age and existing obligations determine the EMI a lender considers manageable over the tenure." },
      { title: "Own contribution", description: "Lenders finance part of the property value; you contribute the balance and associated costs such as registration." },
      { title: "Property assessment", description: "The lender conducts legal and technical checks of title, approvals and value before sanctioning the loan." },
      { title: "Credit history", description: "A consistent record of timely repayments generally supports your application." },
    ],
    documents: [
      commonKyc,
      {
        title: "Income proof",
        items: ["Salary slips and Form 16, or income tax returns for the self-employed", "Bank statements for the period requested by the lender"],
      },
      {
        title: "Property documents",
        items: [
          "Sale agreement or allotment letter",
          "Title documents and chain of ownership",
          "Approved building plan and other approvals",
          "Receipts for any payments already made to the seller or builder",
        ],
      },
    ],
    process: [
      { title: "Set your budget", description: "Estimate the EMI and work out how much of the property cost you will fund yourself.", icon: "calculator" },
      { title: "Share your requirement", description: "Tell us about the property and your income through the enquiry form.", icon: "send" },
      { title: "Prepare documents", description: "We explain the income and property documents lenders usually ask for.", icon: "clipboard" },
      { title: "Lender assessment", description: "The lender evaluates your application and the property, then decides on sanction and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing, legal and valuation charges", value: "", verified: false }],
    calculator: { principal: 3000000, annualRate: 8.5, tenureMonths: 240, minPrincipal: 100000, maxPrincipal: 50000000, maxTenureMonths: 360 },
    faqs: [
      {
        id: "hl-down-payment",
        question: "How much of the property cost will I need to pay myself?",
        answer: "Lenders finance only part of the property value, within limits set by regulation and their own policy. You pay the balance, plus costs such as stamp duty and registration. The lender confirms the exact amount it can finance after assessing the property.",
      },
      {
        id: "hl-tenure",
        question: "Is a longer tenure always better?",
        answer: "A longer tenure lowers the EMI but increases the total interest you pay. Use the EMI calculator to compare the total repayment across different tenures.",
      },
      {
        id: "hl-coapplicant",
        question: "Can I apply with a co-applicant?",
        answer: "Many lenders allow a co-applicant, often a close family member, whose income may be considered. The lender's policy determines who can be a co-applicant and how their income is treated.",
      },
    ],
    relatedSlugs: ["loan-against-property", "personal-loan"],
    relatedArticleSlugs: ["loan-documents-checklist", "how-emi-is-calculated"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Home Loan: Eligibility, Property Documents and EMI",
      description:
        "A plain-language guide to home loans in India: how lenders assess eligibility, which income and property documents to prepare, and how to estimate EMI.",
      path: "/loans/home-loan",
      keywords: ["home loan documentation", "home loan eligibility", "home loan EMI calculator"],
    },
  },
  {
    slug: "business-loan",
    reviewedOn: "2026-10-12",
    banner: {
      eyebrow: "Business Loan",
      heading: "Business financing, explained in practical terms",
      description:
        "See what lenders typically review for business loans, from business vintage and turnover to banking and tax records, so you can prepare a stronger enquiry.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=business-loan" },
      secondaryCta: { label: "Review eligibility", href: "/eligibility" },
      image: {
        src: "/images/photos/business-loan.jpg",
        alt: "A business owner in a suit smiling at his office desk with a laptop",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Skytech Aviation, https://unsplash.com/photos/kgc1vAw1Tl8",
      },
      imagePosition: "left",
      theme: "teal",
    },
    definition: {
      term: "What is a business loan?",
      meaning:
        "A business loan is credit extended to a business, or to its owner for business purposes, to fund growth, assets or operations. It may be unsecured or secured, depending on the amount and the lender's policy.",
    },
    overview: [
      "Lenders want to understand how the business earns money and whether its cash flows can support repayments. Clean, consistent records make that assessment easier.",
      "The structure of the loan, such as a term loan or a working-capital facility, should match how and when the business will use the funds.",
    ],
    useCases: [
      { title: "Expansion", description: "Opening a new outlet, adding capacity or entering a new market." },
      { title: "Equipment", description: "Buying machinery, vehicles or technology used in the business." },
      { title: "Cash-flow gaps", description: "Managing seasonal demand or the time between paying suppliers and receiving customer payments." },
    ],
    eligibility: [
      { title: "Business vintage", description: "Lenders usually prefer businesses with a track record of operations, as set out in their policy." },
      { title: "Turnover and profitability", description: "Income tax returns, financial statements and GST returns help the lender gauge scale and stability." },
      { title: "Banking conduct", description: "Bank statements show the regularity of inflows, balances and any cheque or EMI bounces." },
      { title: "Promoter credit history", description: "The credit history of the business and its owners or directors is usually reviewed." },
    ],
    documents: [
      commonKyc,
      {
        title: "Business documents",
        items: [
          "Business registration (for example, GST registration, Udyam registration, partnership deed or certificate of incorporation)",
          "Income tax returns and financial statements for recent years",
          "Business bank statements",
          "GST returns, where applicable",
        ],
      },
    ],
    process: [
      { title: "Define the need", description: "Clarify the amount, purpose and how the business will repay.", icon: "target" },
      { title: "Share your requirement", description: "Tell us about your business through the enquiry form.", icon: "send" },
      { title: "Organise records", description: "We explain the financial and banking documents lenders usually review.", icon: "clipboard" },
      { title: "Lender assessment", description: "The lender evaluates the business and decides on sanction and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing and other charges", value: "", verified: false }],
    calculator: { principal: 1000000, annualRate: 15, tenureMonths: 36, minPrincipal: 50000, maxPrincipal: 50000000, maxTenureMonths: 120 },
    faqs: [
      {
        id: "bl-new-business",
        question: "Can a new business get a loan?",
        answer: "Some lenders and government-supported schemes cater to newer businesses, while many lenders require a minimum operating history. Options depend on the lender's policy and the strength of your records.",
      },
      {
        id: "bl-gst",
        question: "Is GST registration required?",
        answer: "Not every business is required to register for GST, but lenders often use GST returns to verify turnover where they exist. Requirements differ by lender.",
      },
    ],
    relatedSlugs: ["overdraft-cash-credit", "machinery-loan", "loan-against-property"],
    relatedArticleSlugs: ["loan-documents-checklist", "credit-score-and-loan-eligibility"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Business Loan: Requirements, Documents and Process",
      description:
        "Understand business loan requirements in India: business vintage, turnover, banking, documents and the steps from enquiry to the lender's decision.",
      path: "/loans/business-loan",
      keywords: ["business loan requirements", "business loan documents", "MSME loan eligibility"],
    },
  },
  {
    slug: "loan-against-property",
    reviewedOn: "2026-10-12",
    banner: {
      eyebrow: "Loan Against Property",
      heading: "Use property you own to plan larger financing needs",
      description:
        "Understand how a loan against property works, how lenders value the property, and what mortgaging it means for you before you decide.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=loan-against-property" },
      secondaryCta: { label: "Estimate your EMI", href: "/emi-calculator" },
      image: {
        src: "/images/photos/loan-against-property.jpg",
        alt: "Two people shaking hands over a model house, with keys and signed papers on the table",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Tuấn 123, https://unsplash.com/photos/69K2AGQc_Yw",
      },
      imagePosition: "right",
      theme: "light",
    },
    definition: {
      term: "What is a loan against property?",
      meaning:
        "A loan against property (LAP) is a secured loan in which you mortgage a residential or commercial property you own. You continue to use the property, but the lender holds a charge on it until the loan is repaid.",
    },
    overview: [
      "Because the loan is secured, lenders may consider larger amounts and longer tenures than for unsecured loans. The loan amount is a proportion of the property's assessed value and also depends on your income.",
      "If repayments are not made as agreed, the lender has the right to enforce its security over the property. Borrow only what you can comfortably repay.",
    ],
    useCases: [
      { title: "Business growth", description: "Funding expansion or working capital using a personal or business property." },
      { title: "Large planned expenses", description: "Education, medical or family expenses that need a larger amount." },
      { title: "Restructuring debt", description: "Replacing several borrowings with one structured repayment, where it reduces overall cost." },
    ],
    eligibility: [
      { title: "Ownership and title", description: "The property must be in your name, or jointly held with co-applicants, with clear and marketable title." },
      { title: "Property valuation", description: "The lender's valuer assesses the market value, which caps the amount the lender will consider." },
      { title: "Repayment capacity", description: "Your income and existing obligations determine an EMI the lender considers manageable." },
      { title: "Property type and use", description: "Lenders have policies on residential, commercial and self-occupied or rented properties." },
    ],
    documents: [
      commonKyc,
      { title: "Income proof", items: ["Salary slips or income tax returns", "Bank statements for the period requested"] },
      {
        title: "Property documents",
        items: ["Title deed and chain of ownership", "Approved plan and occupancy documents, where applicable", "Latest property tax receipts"],
      },
    ],
    process: [
      { title: "Assess your need", description: "Decide the amount and make sure the EMI fits your cash flow.", icon: "calculator" },
      { title: "Share your requirement", description: "Tell us about the property and your income through the enquiry form.", icon: "send" },
      { title: "Property checks", description: "The lender conducts legal and technical assessments of the property.", icon: "scale" },
      { title: "Lender decision", description: "The lender decides on sanction, amount and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing, legal and valuation charges", value: "", verified: false }],
    calculator: { principal: 2500000, annualRate: 10, tenureMonths: 120, minPrincipal: 100000, maxPrincipal: 50000000, maxTenureMonths: 240 },
    faqs: [
      {
        id: "lap-use",
        question: "Can I keep living in, or using, the mortgaged property?",
        answer: "Yes. You usually continue to occupy or use the property. The lender holds a charge over it until the loan is repaid in full.",
      },
      {
        id: "lap-value",
        question: "Will I receive the full value of my property as a loan?",
        answer: "No. Lenders typically lend a portion of the assessed value, and the exact proportion depends on the property type and the lender's policy.",
      },
    ],
    relatedSlugs: ["home-loan", "commercial-property-purchase", "business-loan"],
    relatedArticleSlugs: ["loan-documents-checklist", "responsible-borrowing-checklist"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Loan Against Property: How It Works and What to Prepare",
      description:
        "Learn how a loan against property works in India, how lenders value property, the documents involved and the risks to consider before mortgaging.",
      path: "/loans/loan-against-property",
      keywords: ["loan against property", "LAP eligibility", "mortgage loan documents"],
    },
  },
  {
    slug: "commercial-property-purchase",
    reviewedOn: "2026-12-14",
    banner: {
      eyebrow: "Purchase of Commercial Property",
      heading: "Buy the premises your business will grow into",
      description:
        "Understand how loans to purchase a shop, office or other commercial property are assessed, what you will usually contribute yourself, and which documents lenders review.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=commercial-property-purchase" },
      secondaryCta: { label: "Estimate your EMI", href: "/emi-calculator" },
      image: {
        src: "/images/photos/commercial-property-purchase.jpg",
        alt: "A modern commercial building with lit shopfronts and offices, people walking to the entrance",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Aalo Lens, https://unsplash.com/photos/fhD2TTSWfG0",
      },
      imagePosition: "right",
      theme: "navy",
    },
    definition: {
      term: "What is a commercial property purchase loan?",
      meaning:
        "It is a secured loan used to buy commercial premises, such as a shop, office, showroom or warehouse. The property being bought is mortgaged to the lender until the loan is repaid.",
    },
    overview: [
      "Lenders usually finance a portion of the property's value and expect you to fund the balance, along with stamp duty and registration, from your own resources.",
      "Because commercial property is often bought for business use or rental income, lenders look closely at the cash flows that will support the repayments, as well as the property's title, approvals and marketability.",
    ],
    useCases: [
      { title: "Owning your workplace", description: "Buying the office, shop or showroom your business operates from, instead of renting." },
      { title: "Expanding to a new location", description: "Purchasing premises for a new branch, clinic, studio or outlet." },
      { title: "Investment property", description: "Buying a commercial unit to lease out, subject to the lender's policy on rental income." },
    ],
    eligibility: [
      { title: "Repayment capacity", description: "Lenders assess your income or business cash flow, and any expected rental income, against the proposed EMI." },
      { title: "Own contribution", description: "You fund the part of the price the lender does not finance, plus registration and related costs." },
      { title: "Property assessment", description: "The lender carries out legal checks of title and approvals and a technical valuation of the property." },
      { title: "Credit and business history", description: "The repayment history of the applicant, and of the business where relevant, is reviewed." },
    ],
    documents: [
      commonKyc,
      {
        title: "Income and business proof",
        items: ["Income tax returns and financial statements", "Bank statements for the period requested", "Business registration documents, where applicable"],
      },
      {
        title: "Property documents",
        items: ["Sale agreement or allotment letter", "Title documents and chain of ownership", "Approved plan, occupancy or completion certificate, where applicable"],
      },
    ],
    process: [
      { title: "Plan the purchase", description: "Work out your own contribution and an EMI your cash flow can support.", icon: "calculator" },
      { title: "Share your requirement", description: "Tell us about the property and your income through the enquiry form.", icon: "send" },
      { title: "Prepare documents", description: "We explain the business and property documents lenders usually ask for.", icon: "clipboard" },
      { title: "Lender assessment", description: "The lender evaluates you and the property, then decides on sanction and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing, legal and valuation charges", value: "", verified: false }],
    calculator: { principal: 5000000, annualRate: 10, tenureMonths: 120, minPrincipal: 500000, maxPrincipal: 100000000, maxTenureMonths: 240 },
    faqs: [
      {
        id: "cpp-difference",
        question: "How is this different from a home loan?",
        answer: "A home loan is for residential property you will live in. A commercial property loan is for shops, offices and similar premises, so lenders generally apply different financing limits, tenures and checks.",
      },
      {
        id: "cpp-rental",
        question: "Can rental income from the property be considered?",
        answer: "Some lenders consider expected or existing lease rentals when assessing repayment capacity. Whether and how they do so depends on the lender's policy and the lease documents.",
      },
    ],
    relatedSlugs: ["loan-against-property", "business-loan"],
    relatedArticleSlugs: ["loan-documents-checklist", "how-emi-is-calculated"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Commercial Property Purchase Loan: Eligibility and Documents",
      description:
        "How loans to buy a shop, office or commercial property work in India: your own contribution, how lenders assess the property, documents to prepare and EMI.",
      path: "/loans/commercial-property-purchase",
      keywords: ["commercial property loan", "loan to buy office", "shop purchase loan"],
    },
  },
  {
    slug: "project-funding",
    reviewedOn: "2026-12-14",
    banner: {
      eyebrow: "Project Funding",
      heading: "Funding for projects, from plan to completion",
      description:
        "See how lenders assess a new project, what a project report should cover, and how funds are usually released in stages as the work progresses.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=project-funding" },
      secondaryCta: { label: "Review eligibility", href: "/eligibility" },
      image: {
        src: "/images/photos/project-funding.jpg",
        alt: "Two engineers in hard hats reviewing project plans by a window overlooking a city skyline",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Fiqih Alfarish, https://unsplash.com/photos/Z5-vI_pTIhA",
      },
      imagePosition: "left",
      theme: "teal",
    },
    definition: {
      term: "What is project funding?",
      meaning:
        "Project funding is financing for a specific, defined project, such as a new factory, a construction or real-estate development, or a major expansion. Repayment is planned around the cash flows the project is expected to generate.",
    },
    overview: [
      "Lenders study the project in detail: its total cost, how it will be financed, the promoters' own contribution, approvals, timelines and projected revenue. A well-prepared project report is central to the assessment.",
      "Funds are commonly released in stages linked to progress, and the lender may monitor the project until completion. Structures, security and terms differ widely between lenders and projects.",
    ],
    useCases: [
      { title: "New manufacturing unit", description: "Land, building, plant and machinery for a new production facility." },
      { title: "Construction and real estate", description: "Development of residential or commercial projects, subject to approvals and lender policy." },
      { title: "Expansion and modernisation", description: "Large capacity additions or upgrades to an existing business." },
    ],
    eligibility: [
      { title: "Project viability", description: "Lenders test whether projected revenue can cover costs and repayments, often with an independent review." },
      { title: "Promoters' contribution", description: "The promoters are usually expected to fund a share of the project cost from their own resources." },
      { title: "Track record", description: "The experience and financial history of the promoters and their existing businesses are reviewed." },
      { title: "Approvals and security", description: "Statutory approvals, clear land title and the security offered all affect the lender's decision." },
    ],
    documents: [
      commonKyc,
      {
        title: "Project documents",
        items: ["Detailed project report with cost estimates and projections", "Approvals, licences and sanctioned plans", "Land or site title documents", "Quotations for major equipment or contracts"],
      },
      {
        title: "Promoter and business documents",
        items: ["Income tax returns and financial statements of the promoters and existing businesses", "Bank statements", "Details of existing borrowings"],
      },
    ],
    process: [
      { title: "Prepare the project report", description: "Set out the cost, financing plan, timelines and projected cash flows.", icon: "clipboard" },
      { title: "Share your requirement", description: "Tell us about the project through the enquiry form.", icon: "send" },
      { title: "Lender appraisal", description: "The lender appraises the project and promoters, often with technical and legal checks.", icon: "search" },
      { title: "Sanction and staged release", description: "The lender decides on sanction and releases funds as the project progresses.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing, appraisal and other charges", value: "", verified: false }],
    calculator: { principal: 20000000, annualRate: 11, tenureMonths: 84, minPrincipal: 1000000, maxPrincipal: 100000000, maxTenureMonths: 180 },
    faqs: [
      {
        id: "pf-report",
        question: "What should a project report include?",
        answer: "Typically the project's purpose, total cost and its break-up, the financing plan, the promoters' background, approvals, implementation timeline, and projected revenue, costs and cash flows. Lenders may ask for it in their own format.",
      },
      {
        id: "pf-moratorium",
        question: "Do repayments start before the project is complete?",
        answer: "Some lenders offer a moratorium, a period after disbursement during which principal repayments are deferred. Whether one is offered, and for how long, depends on the lender and the project.",
      },
    ],
    relatedSlugs: ["machinery-loan", "business-loan"],
    relatedArticleSlugs: ["loan-documents-checklist", "responsible-borrowing-checklist"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Project Funding: How Lenders Assess Projects and What to Prepare",
      description:
        "A plain-language guide to project funding in India: project reports, promoters' contribution, approvals, staged disbursement and the documents lenders review.",
      path: "/loans/project-funding",
      keywords: ["project funding", "project finance India", "project loan documents"],
    },
  },
  {
    slug: "car-loan",
    reviewedOn: "2026-12-14",
    banner: {
      eyebrow: "Car Loan",
      heading: "Drive home your next car with a clear plan",
      description:
        "Learn how car loans work for new and used cars, what lenders usually consider, and how the EMI changes with the amount and tenure you choose.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=car-loan" },
      secondaryCta: { label: "Calculate your EMI", href: "/emi-calculator" },
      image: {
        src: "/images/photos/car-loan.jpg",
        alt: "New cars in a showroom, a red car in front with a ribbon on its roof",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Portafolio fotográfico automotriz, https://unsplash.com/photos/AmFj7Xn9x_k",
      },
      imagePosition: "right",
      theme: "light",
    },
    definition: {
      term: "What is a car loan?",
      meaning:
        "A car loan is a secured loan to buy a new or used car. The car is hypothecated to the lender, which means the lender holds a charge on it, recorded on the registration certificate, until the loan is fully repaid.",
    },
    overview: [
      "Lenders usually finance a portion of the car's on-road or valuation price, and you pay the balance as a down payment. Used-car loans depend on the car's age, condition and valuation.",
      "Tenures are typically shorter than for property loans. A larger down payment or shorter tenure lowers the total interest you pay, so compare options with the EMI calculator.",
    ],
    useCases: [
      { title: "New car", description: "Buying a new car from an authorised dealer." },
      { title: "Used car", description: "Buying a pre-owned car, subject to the lender's policy on age and valuation." },
      { title: "Upgrade", description: "Moving to a bigger or newer car as your needs change." },
    ],
    eligibility: [
      { title: "Income and employment", description: "Salaried and self-employed applicants are assessed on stable, verifiable income." },
      { title: "Credit history", description: "Your repayment record and existing loans or card dues are reviewed." },
      { title: "Down payment", description: "You fund the part of the price the lender does not finance, plus insurance and registration where not included." },
      { title: "Vehicle details", description: "The model, price or valuation, and for used cars the age and condition, affect the amount offered." },
    ],
    documents: [
      commonKyc,
      {
        title: "Income proof",
        items: ["Salary slips or income tax returns", "Bank statements for the period requested"],
      },
      {
        title: "Vehicle documents",
        items: ["Proforma invoice or quotation from the dealer", "For used cars: registration certificate, insurance and valuation report"],
      },
    ],
    process: [
      { title: "Choose your car and budget", description: "Decide on the car and the EMI and down payment that suit you.", icon: "calculator" },
      { title: "Share your requirement", description: "Tell us the car, its price and your income through the enquiry form.", icon: "send" },
      { title: "Discuss suitable options", description: "We explain the lending partners that may suit your profile.", icon: "handshake" },
      { title: "Lender decision", description: "The lender verifies documents and decides on sanction and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing and other charges", value: "", verified: false }],
    calculator: { principal: 800000, annualRate: 9.5, tenureMonths: 60, minPrincipal: 50000, maxPrincipal: 10000000, maxTenureMonths: 96 },
    faqs: [
      {
        id: "cl-hypothecation",
        question: "What does hypothecation mean?",
        answer: "It means the car is security for the loan. The lender's charge is recorded on the registration certificate and is removed after you repay the loan and complete the closure formalities.",
      },
      {
        id: "cl-used",
        question: "Can I get a loan for a used car?",
        answer: "Many lenders finance used cars, usually within limits on the car's age and based on a valuation. The amount and terms depend on the lender's policy.",
      },
    ],
    relatedSlugs: ["personal-loan", "home-loan"],
    relatedArticleSlugs: ["how-emi-is-calculated", "credit-score-and-loan-eligibility"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Car Loan: Eligibility, Documents and EMI for New and Used Cars",
      description:
        "Understand car loans in India: down payment, hypothecation, eligibility, documents for new and used cars, and how to estimate your EMI before you enquire.",
      path: "/loans/car-loan",
      keywords: ["car loan", "used car loan", "car loan EMI"],
    },
  },
  {
    slug: "overdraft-cash-credit",
    reviewedOn: "2026-12-14",
    banner: {
      eyebrow: "Overdraft and Cash Credit (OD/CC)",
      heading: "Working capital that flexes with your business",
      description:
        "Understand how overdraft and cash credit limits work, how interest is usually charged on the amount you use, and what lenders review before sanctioning a limit.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=overdraft-cash-credit" },
      secondaryCta: { label: "Review eligibility", href: "/eligibility" },
      image: {
        src: "/images/photos/overdraft-cash-credit.jpg",
        alt: "A smiling shop owner taking a customer's payment at a counter terminal",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Patrick Tomasso, https://unsplash.com/photos/fMntI8HAAB8",
      },
      imagePosition: "right",
      theme: "navy",
    },
    definition: {
      term: "What is OD/CC?",
      meaning:
        "An overdraft (OD) or cash credit (CC) is a working-capital limit on a business account. You can draw funds as needed up to the sanctioned limit and repay as cash comes in. Interest is generally charged only on the amount used and for the period it is used.",
    },
    overview: [
      "Cash credit limits are usually linked to the business's stock and receivables, and the lender may ask for regular stock statements to set the drawing power. Overdraft limits may be secured by property, deposits or other assets.",
      "Limits are typically reviewed and renewed periodically. Because there is no fixed EMI, it helps to track utilisation and interest closely and to keep the account active and in order.",
    ],
    useCases: [
      { title: "Stock and raw material", description: "Buying inventory ahead of busy seasons or large orders." },
      { title: "Receivable gaps", description: "Paying suppliers and staff while waiting for customers to pay." },
      { title: "Day-to-day operations", description: "Covering routine expenses when inflows and outflows do not line up." },
    ],
    eligibility: [
      { title: "Turnover and profitability", description: "Income tax returns, financial statements and GST returns help the lender size the limit." },
      { title: "Banking conduct", description: "Regular inflows, healthy balances and no bounces support an application." },
      { title: "Working-capital cycle", description: "Stock, debtor and creditor levels show how much working capital the business genuinely needs." },
      { title: "Security", description: "Lenders may take a charge on stock and receivables and ask for collateral such as property or deposits." },
    ],
    documents: [
      commonKyc,
      {
        title: "Business documents",
        items: ["Business registration and GST registration, where applicable", "Income tax returns and financial statements", "GST returns, where applicable", "Business bank statements"],
      },
      {
        title: "Working-capital details",
        items: ["Stock and debtors statements", "Projections of turnover and working-capital needs", "Documents of any collateral offered"],
      },
    ],
    process: [
      { title: "Estimate your need", description: "Work out how much working capital your business cycle requires.", icon: "target" },
      { title: "Share your requirement", description: "Tell us about your business through the enquiry form.", icon: "send" },
      { title: "Organise records", description: "We explain the financial, stock and banking records lenders usually review.", icon: "clipboard" },
      { title: "Lender assessment", description: "The lender decides on the limit, security and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing, renewal and other charges", value: "", verified: false }],
    faqs: [
      {
        id: "odcc-difference",
        question: "What is the difference between OD and CC?",
        answer: "Both let you draw funds up to a limit. Cash credit is generally linked to stock and receivables with a drawing power based on stock statements, while an overdraft is often secured by other assets such as property or fixed deposits. Lenders use the terms in slightly different ways.",
      },
      {
        id: "odcc-interest",
        question: "Do I pay interest on the full limit?",
        answer: "Generally, interest is charged on the amount you actually use and for the days you use it, not on the full sanctioned limit. Some lenders also levy charges on unused limits or at renewal, so check the sanction terms.",
      },
      {
        id: "odcc-emi",
        question: "Why is there no EMI calculator on this page?",
        answer: "OD and CC limits do not have fixed monthly instalments. You repay as cash comes in, and interest is usually serviced monthly on the amount used.",
      },
    ],
    relatedSlugs: ["business-loan", "machinery-loan"],
    relatedArticleSlugs: ["loan-documents-checklist", "credit-score-and-loan-eligibility"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Overdraft and Cash Credit (OD/CC): How Working-Capital Limits Work",
      description:
        "Understand OD and CC limits for businesses in India: drawing power, interest on utilised amount, security, renewal and the documents lenders review.",
      path: "/loans/overdraft-cash-credit",
      keywords: ["cash credit limit", "overdraft facility for business", "OD CC loan"],
    },
  },
  {
    slug: "machinery-loan",
    reviewedOn: "2026-12-14",
    banner: {
      eyebrow: "Machinery Loan",
      heading: "Finance the machinery that powers your growth",
      description:
        "See how machinery and equipment loans work, what lenders usually look at, and which business and supplier documents to keep ready.",
      primaryCta: { label: "Make an enquiry", href: "/contact-us?loan=machinery-loan" },
      secondaryCta: { label: "Estimate your EMI", href: "/emi-calculator" },
      image: {
        src: "/images/photos/machinery-loan.jpg",
        alt: "A worker welding inside a busy industrial workshop full of machinery",
        width: 1040,
        height: 845,
        credit: "Photo from Unsplash, free to use under the Unsplash License (https://unsplash.com/license): Cemrecan Yurtman, https://unsplash.com/photos/ox5Dv5QD3-8",
      },
      imagePosition: "left",
      theme: "light",
    },
    definition: {
      term: "What is a machinery loan?",
      meaning:
        "A machinery loan is a term loan to buy new or used machinery and equipment for a business. The machinery itself is often hypothecated to the lender as security, and the loan is repaid in instalments.",
    },
    overview: [
      "Lenders usually finance a portion of the machinery cost based on the supplier's quotation, and you contribute the balance. Additional security may be asked for, depending on the amount and your profile.",
      "Because new machinery should increase output or reduce costs, lenders look at how it fits your business and whether the extra cash flow supports the repayments.",
    ],
    useCases: [
      { title: "New machinery", description: "Buying production, processing or packaging machinery." },
      { title: "Upgrades and replacement", description: "Replacing older equipment to improve quality or efficiency." },
      { title: "Capacity for new orders", description: "Adding equipment to take on larger or new contracts." },
    ],
    eligibility: [
      { title: "Business vintage and turnover", description: "Lenders review how long the business has operated and its scale and profitability." },
      { title: "Machinery details", description: "Quotations, the supplier's standing and, for used machinery, a valuation inform the amount financed." },
      { title: "Banking conduct", description: "Bank statements show the regularity of inflows and any bounces." },
      { title: "Existing obligations", description: "Current loans and limits are compared with cash flow to assess repayment capacity." },
    ],
    documents: [
      commonKyc,
      {
        title: "Business documents",
        items: ["Business registration and GST registration, where applicable", "Income tax returns and financial statements", "Business bank statements"],
      },
      {
        title: "Machinery documents",
        items: ["Quotation or proforma invoice from the supplier", "Specifications of the machinery", "For used machinery: valuation report and proof of ownership"],
      },
    ],
    process: [
      { title: "Choose the machinery", description: "Get quotations and work out how the machinery adds to your output.", icon: "target" },
      { title: "Share your requirement", description: "Tell us about your business and the machinery through the enquiry form.", icon: "send" },
      { title: "Organise records", description: "We explain the business and supplier documents lenders usually ask for.", icon: "clipboard" },
      { title: "Lender assessment", description: "The lender evaluates the business and machinery, then decides on sanction and terms.", icon: "landmark" },
    ],
    rates: [{ label: "Interest rate", value: "", verified: false }],
    fees: [{ label: "Processing and other charges", value: "", verified: false }],
    calculator: { principal: 2000000, annualRate: 12, tenureMonths: 60, minPrincipal: 100000, maxPrincipal: 50000000, maxTenureMonths: 120 },
    faqs: [
      {
        id: "ml-used",
        question: "Can I finance used or imported machinery?",
        answer: "Some lenders finance used or imported machinery, usually with a valuation or extra documentation. Policies differ, so share the details in your enquiry.",
      },
      {
        id: "ml-collateral",
        question: "Is collateral needed beyond the machinery?",
        answer: "It depends on the amount, the machinery and your profile. Some loans are secured only by the machinery, while others need additional security. The lender decides.",
      },
    ],
    relatedSlugs: ["business-loan", "project-funding"],
    relatedArticleSlugs: ["loan-documents-checklist", "how-emi-is-calculated"],
    disclaimer: RATE_NOTE,
    seo: {
      title: "Machinery Loan: Eligibility, Documents and EMI for Equipment",
      description:
        "How machinery and equipment loans work for businesses in India: what lenders assess, supplier and business documents to prepare, and how to estimate EMI.",
      path: "/loans/machinery-loan",
      keywords: ["machinery loan", "equipment finance", "machinery loan for MSME"],
    },
  },
];
