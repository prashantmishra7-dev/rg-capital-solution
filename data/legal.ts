import { lendersContent } from "@/data/lenders";
import type { LegalPage } from "@/types/content";

/**
 * Legal page TEMPLATES. Every page must be reviewed by a qualified legal
 * professional against the company's actual status, arrangements and data
 * practices before publication. Bracketed text marks company-specific
 * details that are still to be confirmed.
 */
const LAST_UPDATED = "2026-10-12";

export const legalPages: LegalPage[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    intro:
      "This policy explains what personal information we collect through this website, why we collect it, and the choices you have.",
    lastUpdated: LAST_UPDATED,
    seo: {
      title: "Privacy Policy",
      description: "How RG Capital Solution collects, uses and protects personal information shared through this website.",
      path: "/privacy-policy",
    },
    sections: [
      {
        id: "who-we-are",
        heading: "Who we are",
        paragraphs: [
          "This website is operated by RG Capital Solution, a loan marketplace and direct selling agent. We are not a bank or a non-banking financial company.",
        ],
      },
      {
        id: "information-we-collect",
        heading: "Information we collect",
        paragraphs: ["When you submit an enquiry, we collect the information you choose to provide:"],
        list: ["Name", "Email address", "Mobile number", "The loan category you are interested in", "Your message"],
      },
      {
        id: "reviews",
        heading: "Customer reviews",
        paragraphs: [
          "When you write a review, we receive your rating, your review, your name, your city if you give it, the loan we helped you with and your mobile number. We use your mobile number only to confirm that you are our customer and never publish it. With your permission, we publish your review with your first name, last initial, city, loan and rating. To have your review removed, contact us.",
        ],
      },
      {
        id: "information-we-do-not-collect",
        heading: "Information we do not ask for on this website",
        paragraphs: [
          "We do not ask for bank account numbers, card details, passwords, one-time passwords, or copies of identity or financial documents through this website. Please do not include them in your message.",
        ],
      },
      {
        id: "how-we-use",
        heading: "How we use your information",
        paragraphs: [
          "We use your information to respond to your enquiry and, with your consent, to introduce your enquiry to a relevant lending partner.",
          // To complete after legal review: [Describe any other purposes, the lawful basis and consent mechanism under the Digital Personal Data Protection Act, 2023 and its rules, after legal review.]
        ],
      },
      {
        id: "sharing",
        heading: "Sharing with lending partners",
        paragraphs: [
          "We share your information with a lending partner only to progress an enquiry you have asked us to progress.",
          // To complete after legal review: [List categories of recipients and partner names once confirmed.]
        ],
      },
      // Hidden until the text is written.
      // {
      //   id: "retention",
      //   heading: "Retention",
      //   paragraphs: ["[State how long enquiry data is kept and how it is deleted.]"],
      // },
      {
        id: "cookies",
        heading: "Cookies and analytics",
        paragraphs: [
          "This website does not currently use advertising or analytics cookies. If you choose a language other than English, the page is translated by Google Translate: the page text is sent to Google for translation, and a cookie named googtrans remembers your choice. If analytics are added, this section will be updated and, where required, your consent will be requested first.",
        ],
      },
      {
        id: "your-rights",
        heading: "Your rights",
        paragraphs: [
          "You may ask to access, correct or erase your personal data, or withdraw consent, by contacting us.",
          // To complete after legal review: [Add the contact details of the grievance officer or data protection contact.]
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms and Conditions",
    intro: "These terms govern your use of this website.",
    lastUpdated: LAST_UPDATED,
    seo: {
      title: "Terms and Conditions",
      description: "Terms governing the use of the RG Capital Solution website and its tools.",
      path: "/terms-and-conditions",
    },
    sections: [
      {
        id: "our-role",
        heading: "Our role",
        paragraphs: [
          "RG Capital Solution is a loan marketplace and direct selling agent. We do not lend money. Any loan is offered, approved and administered solely by the relevant lending institution under its own terms.",
        ],
      },
      {
        id: "no-offer",
        heading: "Information is not an offer",
        paragraphs: [
          "Content on this website, including calculator results, is general information. It is not an offer of credit, a recommendation or financial advice, and it does not guarantee eligibility or approval.",
        ],
      },
      {
        id: "enquiries",
        heading: "Enquiries",
        paragraphs: [
          "Submitting an enquiry is not a loan application. We may contact you using the details you provide to respond to your enquiry.",
        ],
      },
      {
        id: "acceptable-use",
        heading: "Acceptable use",
        paragraphs: ["You agree not to misuse this website, submit false information, or attempt to interfere with its operation."],
      },
      // Hidden until the text is written.
      // {
      //   id: "liability",
      //   heading: "Limitation of liability",
      //   paragraphs: ["[To be drafted by legal counsel.]"],
      // },
      {
        id: "governing-law",
        heading: "Governing law",
        // To complete after legal review: [Confirm jurisdiction.]
        paragraphs: ["These terms are governed by the laws of India."],
      },
    ],
  },
  {
    slug: "disclaimer",
    title: "Disclaimer",
    intro: "Please read this disclaimer before relying on information on this website.",
    lastUpdated: LAST_UPDATED,
    seo: {
      title: "Disclaimer",
      description: "Important information about the role of RG Capital Solution and the limits of the information on this website.",
      path: "/disclaimer",
    },
    sections: [
      {
        id: "not-a-lender",
        heading: "We are not a lender",
        paragraphs: [
          "RG Capital Solution is a loan marketplace and direct selling agent. It is not a bank or a non-banking financial company and does not lend money or take credit decisions.",
        ],
      },
      {
        id: "translations",
        heading: "Translations",
        paragraphs: [
          "Translations of this website into other languages are made automatically by Google Translate and may contain errors. The English version is the official version. Please check important details in English or with our team before you rely on them.",
        ],
      },
      {
        id: "lender-names-and-logos",
        heading: "Lender names and logos",
        paragraphs: [lendersContent.trademarkNotice],
      },
      {
        id: "lender-decides",
        heading: "Lenders decide approval and terms",
        paragraphs: [
          "Eligibility, approval, loan amount, interest rate, fees, tenure and all other terms are determined solely by the relevant lending institution. We do not guarantee approval or any particular terms.",
        ],
      },
      {
        id: "calculators",
        heading: "Calculators and examples",
        paragraphs: [
          "Calculator results and worked examples are estimates based on the inputs and assumptions shown. They are illustrative and are not offers. Actual EMIs, repayment schedules and costs depend on the lender's terms.",
        ],
      },
      {
        id: "general-information",
        heading: "General information only",
        paragraphs: [
          "Content is provided for general information and may not reflect the latest regulatory changes or a particular lender's policy. Please verify important information with the lender before making decisions.",
        ],
      },
      {
        id: "fraud",
        heading: "Beware of fraud",
        paragraphs: [
          "We never ask for upfront payments to approve a loan, or for passwords or one-time passwords. If someone claims to represent us, verify using the contact details on this website.",
        ],
      },
    ],
  },
  {
    slug: "grievance-redressal",
    title: "Grievance Redressal",
    intro: "If you are unhappy with our service, we want to hear from you and resolve it fairly.",
    lastUpdated: LAST_UPDATED,
    seo: {
      title: "Grievance Redressal",
      description: "How to raise a complaint with RG Capital Solution, and how to escalate a complaint about a lending institution.",
      path: "/grievance-redressal",
    },
    sections: [
      {
        id: "how-to-complain",
        heading: "How to raise a complaint with us",
        paragraphs: [
          "Contact us using the details on our Contact Us page, with your name, contact details and a description of the issue.",
        ],
      },
      {
        id: "lender-complaints",
        heading: "Complaints about a loan or lender",
        paragraphs: [
          "Complaints about a loan, including its approval, interest, charges or recovery, should be raised with the lending institution through its grievance redressal mechanism. We can help you identify the right contact.",
          "If a regulated entity does not resolve your complaint within the period specified, or you are not satisfied with the response, you may be able to approach the Reserve Bank of India's Integrated Ombudsman through its Complaint Management System, subject to the scheme's conditions.",
        ],
      },
    ],
  },
];

export function getLegalPage(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}
