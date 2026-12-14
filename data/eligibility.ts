import type { Banner, IconName } from "@/types/content";

export const eligibilityContent = {
  banner: {
    eyebrow: "Eligibility",
    heading: "What lenders usually consider before they lend",
    description:
      "A general guide to the factors behind loan eligibility. Every lender sets its own criteria, so use this to prepare, not as a decision.",
    primaryCta: { label: "Explore Loan Options", href: "/loans" },
    secondaryCta: { label: "Calculate your EMI", href: "/emi-calculator" },
    theme: "light",
  } satisfies Banner,
  summary:
    "In short: lenders want to know that you can repay comfortably and that you have repaid responsibly before. They look at your income and its stability, your credit history, your existing obligations, the amount and tenure you request, and your documents. For secured loans, they also assess the property or asset.",
  factors: [
    {
      id: "income",
      icon: "wallet" as IconName,
      title: "Income and employment",
      answer: "Lenders check whether your income is regular and sufficient to cover the new EMI alongside your other commitments.",
      detail: [
        "Salaried applicants are usually assessed on net monthly salary, length of service and employer.",
        "Self-employed applicants are usually assessed on income tax returns, business continuity and bank statements.",
      ],
    },
    {
      id: "credit",
      icon: "chart" as IconName,
      title: "Credit history",
      answer: "Your credit report shows how you have repaid loans and credit cards. Timely repayments generally support an application.",
      detail: [
        "Missed or late payments, settled accounts and high credit card utilisation may be viewed cautiously.",
        "Many loan applications in a short time can also affect how lenders view your profile.",
      ],
    },
    {
      id: "obligations",
      icon: "scale" as IconName,
      title: "Existing financial obligations",
      answer: "Lenders compare your existing EMIs and dues with your income to judge how much more you can repay.",
      detail: [
        "Closing small loans or reducing card balances before applying can improve this ratio.",
        "Each lender sets its own limits on the share of income that can go to EMIs.",
      ],
    },
    {
      id: "amount-tenure",
      icon: "clock" as IconName,
      title: "Loan amount and tenure",
      answer: "A smaller amount or a longer tenure lowers the EMI, which can make a request easier to support, though a longer tenure raises total interest.",
      detail: [
        "Lenders also set minimum and maximum tenures, and age limits at the end of the tenure.",
        "Try different combinations in the EMI calculator before you enquire.",
      ],
    },
    {
      id: "documents",
      icon: "file" as IconName,
      title: "Documentation",
      answer: "Complete, consistent documents let the lender verify your identity, income and, where relevant, the property.",
      detail: [
        "Mismatched names, addresses or figures across documents can slow down or stop an application.",
        "See the loan category pages for the documents commonly requested.",
      ],
    },
  ],
  comparison: {
    caption: "How eligibility focus differs by loan category (general guidance)",
    headers: ["Category", "Security", "Main focus of assessment"],
    rows: [
      ["Personal Loan", "Usually unsecured", "Income, credit history, existing EMIs"],
      ["Business Loan", "Unsecured or secured", "Business vintage, turnover, banking conduct, tax filings"],
      ["Home Loan", "Secured by the home", "Repayment capacity, own contribution, property title and approvals"],
      ["Loan Against Property", "Secured by property you own", "Property value and title, income, existing obligations"],
      ["Purchase of Commercial Property", "Secured by the property being bought", "Cash flow or income, own contribution, property title and value"],
      ["Project Funding", "Usually secured by project assets and other collateral", "Project viability, promoters' contribution and track record, approvals"],
      ["Car Loan", "Secured by the car (hypothecation)", "Income, credit history, down payment, vehicle price"],
      ["Overdraft and Cash Credit (OD/CC)", "Stock, receivables and/or collateral", "Turnover, banking conduct, working-capital cycle"],
      ["Machinery Loan", "Usually secured by the machinery", "Business vintage and turnover, supplier quotation, banking conduct"],
    ],
  },
  disclaimer:
    "This page provides general information only. It is not an assessment of your eligibility and does not guarantee approval. Eligibility criteria, loan amounts, interest rates and terms vary by lender and product and are decided by the lending institution.",
};
