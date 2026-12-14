import type { FaqGroup, FaqItem } from "@/types/content";

export const faqGroups: FaqGroup[] = [
  { id: "marketplace", title: "About our marketplace", intro: "What we do, and what we do not do." },
  { id: "loans", title: "Loan categories", intro: "How the categories we cover differ from one another." },
  { id: "eligibility", title: "Eligibility", intro: "General factors lenders consider. Every lender applies its own criteria." },
  { id: "documents", title: "Documentation", intro: "Documents lenders commonly request, and why." },
  { id: "emi", title: "EMI and calculations", intro: "How instalments are worked out and what affects them." },
  { id: "enquiry", title: "Making an enquiry", intro: "What happens after you get in touch." },
];

export const faqs: FaqItem[] = [
  {
    id: "what-is-marketplace",
    group: "marketplace",
    question: "Is RG Capital Solution a bank or a lender?",
    answer:
      "No. RG Capital Solution is a loan marketplace and direct selling agent (DSA). We help you understand loan options and, where applicable, connect you with relevant lending institutions. We do not lend money, and we do not decide whether a loan is approved.",
  },
  {
    id: "who-decides",
    group: "marketplace",
    question: "Who decides whether my loan is approved?",
    answer:
      "The lending institution alone decides whether to approve a loan, how much to lend, and the interest rate, fees and other terms. We cannot guarantee approval or any particular terms.",
  },
  {
    id: "all-lenders",
    group: "marketplace",
    question: "Do you work with every bank and NBFC?",
    answer:
      "No. We work only with the lending partners we have arrangements with. The names of these partners will be published on this website once the arrangements are confirmed.",
  },
  {
    id: "fees-to-us",
    group: "marketplace",
    question: "Do I pay you a fee?",
    answer:
      "Details of any fees charged to customers will be published here once confirmed. Do not make any payment to anyone claiming to represent us without first verifying it through the contact details on this website.",
  },
  {
    id: "secured-unsecured",
    group: "loans",
    question: "What is the difference between a secured and an unsecured loan?",
    answer:
      "A secured loan, such as a home loan or loan against property, is backed by an asset the lender can enforce against if repayments are not made. An unsecured loan, such as most personal loans, has no such asset, so the lender relies more on your income and credit history.",
  },
  {
    id: "choose-category",
    group: "loans",
    question: "How do I know which loan category suits me?",
    answer:
      "Start with the purpose of the funds, the amount you need and how long you will take to repay. Our loan category pages explain typical uses and requirements for each, and we can talk you through the options when you make an enquiry.",
  },
  {
    id: "eligibility-factors",
    group: "eligibility",
    question: "What do lenders look at when assessing eligibility?",
    answer:
      "Most lenders consider your income and its stability, your credit history, your existing obligations, your age and the loan amount and tenure requested. Secured loans also involve an assessment of the asset offered as security.",
  },
  {
    id: "eligibility-guarantee",
    group: "eligibility",
    question: "If I meet the criteria on your site, will I get a loan?",
    answer:
      "Not necessarily. The information on this site is general guidance. Each lender has its own criteria and makes its own decision after reviewing your application and documents.",
  },
  {
    id: "credit-score",
    group: "eligibility",
    question: "Does checking my own credit report affect my score?",
    answer:
      "Checking your own credit report is generally treated as a soft enquiry and does not affect your score. Applications to lenders usually lead to hard enquiries, and many hard enquiries in a short time may be viewed cautiously.",
  },
  {
    id: "kyc-documents",
    group: "documents",
    question: "Which documents are usually needed?",
    answer:
      "Most lenders ask for KYC documents such as PAN and proof of address, income proof such as salary slips, bank statements or income tax returns, and, for secured loans, documents relating to the property or asset.",
  },
  {
    id: "documents-share",
    group: "documents",
    question: "Should I send my documents through the enquiry form?",
    answer:
      "No. Please do not share documents, account numbers or other sensitive financial details through the enquiry form. If you proceed with a lender, you will submit documents through that lender's own verified process.",
  },
  {
    id: "emi-meaning",
    group: "emi",
    question: "What is an EMI?",
    answer:
      "An equated monthly instalment (EMI) is the fixed amount you pay each month to repay a loan. Each EMI covers interest on the outstanding balance and part of the principal. Early EMIs are mostly interest; later EMIs are mostly principal.",
  },
  {
    id: "emi-accuracy",
    group: "emi",
    question: "Is the EMI from your calculator what I will actually pay?",
    answer:
      "The calculator gives an estimate using the standard reducing-balance formula. Your actual EMI depends on the rate, fees, tenure and repayment schedule the lender offers, which can differ from your inputs.",
  },
  {
    id: "enquiry-next",
    group: "enquiry",
    question: "What happens after I send an enquiry?",
    answer:
      "A member of our team reviews your requirement and contacts you to understand it better. Where suitable, we explain the next steps with a relevant lending partner. Sending an enquiry is not a loan application and does not commit you to anything.",
  },
  {
    id: "enquiry-complaint",
    group: "enquiry",
    question: "How do I raise a complaint?",
    answer:
      "You can raise a complaint through our grievance redressal process. If your complaint relates to a loan from a lending institution, you can also use that lender's grievance process.",
  },
];

export function faqsById(ids: string[]): FaqItem[] {
  return ids.map((id) => faqs.find((f) => f.id === id)).filter((f): f is FaqItem => Boolean(f));
}
