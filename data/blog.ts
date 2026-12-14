import type { BlogArticle, Person, SourceReference } from "@/types/content";

/**
 * Educational articles.
 *
 * Authors and reviewers must be genuine. Until named people are confirmed,
 * articles are credited to the editorial team and no reviewer is shown.
 * Source links must be checked before each publication.
 */
const editorialTeam: Person = { name: "RG Capital Solution editorial team", role: "Editorial team", isPlaceholder: false };

const sources = {
  rbi: { title: "Reserve Bank of India: notifications and master directions", publisher: "Reserve Bank of India", url: "https://www.rbi.org.in/Scripts/NotificationUser.aspx" },
  rbiCms: { title: "Complaint Management System (RBI Integrated Ombudsman Scheme)", publisher: "Reserve Bank of India", url: "https://cms.rbi.org.in" },
  sachet: { title: "Sachet: check whether an entity is registered with a regulator", publisher: "Reserve Bank of India", url: "https://sachet.rbi.org.in" },
  cibil: { title: "TransUnion CIBIL", publisher: "TransUnion CIBIL Limited (credit information company)", url: "https://www.cibil.com" },
  experian: { title: "Experian India", publisher: "Experian Credit Information Company of India", url: "https://www.experian.in" },
  incomeTax: { title: "Income Tax Department e-filing portal", publisher: "Income Tax Department, Government of India", url: "https://www.incometax.gov.in" },
  uidai: { title: "Unique Identification Authority of India", publisher: "UIDAI, Government of India", url: "https://uidai.gov.in" },
} satisfies Record<string, SourceReference>;

export const articles: BlogArticle[] = [
  {
    slug: "how-emi-is-calculated",
    title: "How Your EMI Is Calculated, With a Worked Example",
    excerpt:
      "A step-by-step explanation of the reducing-balance EMI formula, why early instalments are mostly interest, and how tenure changes the total you repay.",
    category: "Understanding EMI",
    image: {
      src: "/images/blog/emi-planning.svg",
      alt: "Illustration of a calculator beside a bar chart showing interest and principal",
      width: 800,
      height: 450,
    },
    author: editorialTeam,
    publishedOn: "2026-10-12",
    updatedOn: "2026-10-12",
    readingMinutes: 6,
    keyTakeaways: [
      "Your EMI depends on three things: the principal, the interest rate and the tenure.",
      "Interest is charged on the outstanding balance, so early EMIs are mostly interest.",
      "A longer tenure lowers the EMI but increases the total interest you pay.",
    ],
    body: [
      { type: "heading", id: "what-is-an-emi", text: "What is an EMI?" },
      {
        type: "paragraph",
        text: "An equated monthly instalment (EMI) is the fixed amount you pay every month to repay a loan. Each instalment has two parts: interest on the balance you still owe, and a repayment of principal that reduces that balance.",
      },
      { type: "heading", id: "the-formula", text: "The formula lenders commonly use" },
      {
        type: "formula",
        label: "Reducing-balance EMI formula",
        expression: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)",
        explanation:
          "P is the principal, r is the monthly interest rate (the annual rate divided by 12, then by 100), and n is the number of monthly instalments.",
      },
      { type: "heading", id: "worked-example", text: "A worked example" },
      {
        type: "paragraph",
        text: "Suppose you borrow ₹5,00,000 at an illustrative annual rate of 12% for 5 years. The monthly rate r is 12 ÷ 12 ÷ 100 = 0.01, and n is 60. Putting these into the formula gives an EMI of about ₹11,122. Over 60 months you repay about ₹6,67,333, of which roughly ₹1,67,333 is interest.",
      },
      {
        type: "callout",
        title: "Illustrative figures only",
        text: "The rate used here is an example to show how the formula works. It is not an offer or an indication of the rate any lender will charge you.",
      },
      { type: "heading", id: "tenure-effect", text: "How tenure changes the picture" },
      {
        type: "table",
        caption: "Effect of tenure on a ₹5,00,000 loan at an illustrative 12% a year",
        headers: ["Tenure", "Monthly EMI", "Total interest"],
        rows: [
          ["3 years", "₹16,607", "₹97,858"],
          ["5 years", "₹11,122", "₹1,67,333"],
          ["7 years", "₹8,826", "₹2,41,415"],
        ],
      },
      {
        type: "paragraph",
        text: "Stretching the tenure reduces the monthly burden, which can make a loan more manageable. The trade-off is that you pay interest for longer, so the total cost rises.",
      },
      { type: "heading", id: "what-else", text: "What the formula does not include" },
      {
        type: "list",
        items: [
          "Processing fees and other one-time charges.",
          "Changes in rate over the tenure for floating-rate loans.",
          "Charges for late payment, part-prepayment or foreclosure, where applicable.",
        ],
      },
      {
        type: "paragraph",
        text: "Before you accept a loan, read the lender's Key Fact Statement, which sets out the annual percentage rate and the charges in a standard format. You can try different amounts and tenures with our EMI calculator.",
      },
    ],
    faqs: [
      {
        id: "blog-emi-zero",
        question: "How is EMI calculated when the interest rate is zero?",
        answer: "With no interest, the EMI is simply the principal divided by the number of instalments.",
      },
      {
        id: "blog-emi-prepay",
        question: "Does prepaying reduce my EMI or my tenure?",
        answer: "It depends on the lender. Some reduce the tenure and keep the EMI unchanged; others let you choose. Check with your lender.",
      },
    ],
    sources: [sources.rbi],
    relatedLoanSlugs: ["personal-loan", "home-loan"],
    seo: {
      title: "How EMI Is Calculated: Formula and Worked Example",
      description:
        "Understand the reducing-balance EMI formula with a worked example in rupees, and see how tenure changes your monthly instalment and total interest.",
      path: "/blog/how-emi-is-calculated",
      keywords: ["EMI calculation formula", "how EMI is calculated", "EMI example"],
    },
  },
  {
    slug: "loan-documents-checklist",
    title: "A Practical Checklist of Loan Documents",
    excerpt:
      "The documents lenders commonly request for personal, home and business loans, why they ask for them, and how to keep them ready.",
    category: "Loan documentation",
    image: {
      src: "/images/blog/documents.svg",
      alt: "Illustration of an organised folder of documents with a checklist",
      width: 800,
      height: 450,
    },
    author: editorialTeam,
    publishedOn: "2026-10-12",
    updatedOn: "2026-10-12",
    readingMinutes: 5,
    keyTakeaways: [
      "Almost every loan needs KYC, income proof and bank statements.",
      "Secured loans add documents about the property or asset.",
      "Each lender sets its own list, so treat any checklist as a starting point.",
    ],
    body: [
      { type: "heading", id: "why-documents", text: "Why lenders ask for documents" },
      {
        type: "paragraph",
        text: "Documents let a lender confirm who you are, verify your income and repayment capacity, and, for secured loans, check the asset offered as security. Having them ready reduces back-and-forth once you apply.",
      },
      { type: "heading", id: "kyc", text: "Identity and address" },
      {
        type: "list",
        items: [
          "PAN card, which is generally required for loans.",
          "Proof of address, such as Aadhaar or another officially valid document accepted by the lender.",
          "A recent photograph.",
        ],
      },
      { type: "heading", id: "income", text: "Income proof" },
      {
        type: "list",
        items: [
          "Salaried: recent salary slips, Form 16, and bank statements showing salary credits.",
          "Self-employed: income tax returns with computation of income, financial statements and bank statements.",
        ],
      },
      { type: "heading", id: "property", text: "Property documents for secured loans" },
      {
        type: "list",
        items: [
          "Title deed and documents showing the chain of ownership.",
          "Sale agreement or allotment letter, for a purchase.",
          "Approved building plan and, where applicable, occupancy documents.",
          "Recent property tax receipts.",
        ],
      },
      { type: "heading", id: "business", text: "Business documents" },
      {
        type: "list",
        items: [
          "Proof of business registration, such as GST or Udyam registration, a partnership deed or a certificate of incorporation.",
          "GST returns, where applicable.",
          "Business bank statements.",
        ],
      },
      {
        type: "callout",
        title: "Keep your documents safe",
        text: "Share documents only through a lender's official, verified channels. Never send them to unverified phone numbers or email addresses.",
      },
    ],
    faqs: [
      {
        id: "blog-docs-aadhaar",
        question: "Is Aadhaar mandatory for a loan?",
        answer: "Lenders accept different officially valid documents for address proof. Ask your lender which documents it accepts.",
      },
    ],
    sources: [sources.uidai, sources.incomeTax, sources.rbi],
    relatedLoanSlugs: ["home-loan", "business-loan", "loan-against-property"],
    seo: {
      title: "Loan Documents Checklist: Personal, Home and Business Loans",
      description:
        "A clear checklist of documents lenders commonly request for personal, home and business loans in India, and why each one matters.",
      path: "/blog/loan-documents-checklist",
      keywords: ["loan documents checklist", "home loan documentation", "business loan documents"],
    },
  },
  {
    slug: "credit-score-and-loan-eligibility",
    title: "How Your Credit Report Shapes Loan Eligibility",
    excerpt:
      "What a credit report contains, how lenders use it, and practical steps to keep your credit history in good order before you borrow.",
    category: "Credit scores",
    image: {
      src: "/images/blog/credit-score.svg",
      alt: "Illustration of a semicircular gauge representing a credit score",
      width: 800,
      height: 450,
    },
    author: editorialTeam,
    publishedOn: "2026-10-12",
    updatedOn: "2026-10-12",
    readingMinutes: 5,
    keyTakeaways: [
      "Credit information companies record your borrowing and repayment history.",
      "Lenders use your report and score as one input, alongside income and other factors.",
      "Paying on time and keeping credit use moderate support a healthier history.",
    ],
    body: [
      { type: "heading", id: "what-is-credit-report", text: "What is a credit report?" },
      {
        type: "paragraph",
        text: "A credit report is a record of your loans and credit cards, maintained by credit information companies licensed in India. It shows your accounts, amounts outstanding, repayment history and recent enquiries by lenders. A credit score summarises this history as a number.",
      },
      { type: "heading", id: "how-lenders-use", text: "How lenders use it" },
      {
        type: "paragraph",
        text: "Lenders review your report to understand how you have handled credit in the past. A record of timely repayments generally supports an application. Missed payments, high utilisation of credit limits or many recent applications may lead a lender to decline or offer different terms. The score is one input; lenders also consider income, obligations and their own policies.",
      },
      { type: "heading", id: "improve", text: "Practical steps for a healthier credit history" },
      {
        type: "list",
        ordered: true,
        items: [
          "Pay every EMI and credit card bill on or before the due date.",
          "Keep the balance on credit cards well below the limit.",
          "Avoid applying to several lenders in a short period.",
          "Review your report periodically and raise a dispute with the credit information company if anything is wrong.",
        ],
      },
      {
        type: "callout",
        title: "Check your own report",
        text: "You can obtain your credit report directly from credit information companies. Checking your own report is generally treated as a soft enquiry.",
      },
    ],
    faqs: [
      {
        id: "blog-credit-no-history",
        question: "What if I have no credit history?",
        answer: "Some lenders consider first-time borrowers based on income and other factors. Options and terms vary by lender.",
      },
    ],
    sources: [sources.cibil, sources.experian, sources.rbi],
    relatedLoanSlugs: ["personal-loan", "business-loan"],
    seo: {
      title: "Credit Report and Loan Eligibility: What Lenders Look For",
      description:
        "Learn what your credit report contains, how lenders in India use it to assess loan eligibility, and practical steps to maintain a healthy credit history.",
      path: "/blog/credit-score-and-loan-eligibility",
      keywords: ["credit score loan eligibility", "credit report India", "improve credit score"],
    },
  },
  {
    slug: "responsible-borrowing-checklist",
    title: "Responsible Borrowing: Questions to Ask Before You Sign",
    excerpt:
      "A short checklist to help you judge affordability, understand the true cost of a loan and recognise warning signs of unauthorised lending.",
    category: "Responsible borrowing",
    image: {
      src: "/images/blog/responsible-borrowing.svg",
      alt: "Illustration of a shield with a tick mark beside a signed agreement",
      width: 800,
      height: 450,
    },
    author: editorialTeam,
    publishedOn: "2026-10-12",
    updatedOn: "2026-10-12",
    readingMinutes: 4,
    keyTakeaways: [
      "Make sure total EMIs stay comfortably within your monthly income.",
      "Compare loans on their annual percentage rate and total cost, not only the EMI.",
      "Verify that the lender is a regulated entity before sharing documents or paying anything.",
    ],
    body: [
      { type: "heading", id: "affordability", text: "Can you comfortably afford the EMI?" },
      {
        type: "paragraph",
        text: "List your monthly income and essential expenses, then add all existing EMIs. The new EMI should leave room for savings and unexpected costs. Use the EMI calculator to try different amounts and tenures.",
      },
      { type: "heading", id: "true-cost", text: "Do you understand the full cost?" },
      {
        type: "list",
        items: [
          "Ask for the Key Fact Statement and read the annual percentage rate.",
          "Check processing fees, insurance and any other charges.",
          "Understand penal charges for late payment and the terms for prepayment.",
        ],
      },
      { type: "heading", id: "verify-lender", text: "Is the lender genuine?" },
      {
        type: "paragraph",
        text: "Before you share documents or make any payment, confirm that the lender is a bank or a regulated non-banking financial company. The Reserve Bank of India's Sachet portal lets you check registered entities and report suspicious ones.",
      },
      {
        type: "callout",
        title: "Warning signs",
        text: "Be cautious of anyone asking for an upfront payment to approve a loan, pressuring you to decide immediately, or asking for access to your phone contacts or photos.",
      },
    ],
    faqs: [
      {
        id: "blog-rb-complaint",
        question: "Where can I complain about a regulated lender?",
        answer: "First raise the complaint with the lender. If it is not resolved, you may approach the Reserve Bank of India's Integrated Ombudsman through its complaint management system, subject to the scheme's conditions.",
      },
    ],
    sources: [sources.sachet, sources.rbiCms, sources.rbi],
    relatedLoanSlugs: ["personal-loan", "loan-against-property"],
    seo: {
      title: "Responsible Borrowing Checklist: Questions Before You Sign",
      description:
        "Check affordability, understand the full cost of a loan and learn how to verify a lender in India before you share documents or sign an agreement.",
      path: "/blog/responsible-borrowing-checklist",
      keywords: ["responsible borrowing", "verify lender RBI", "loan affordability"],
    },
  },
];
