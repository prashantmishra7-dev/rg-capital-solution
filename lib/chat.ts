import { searchEntries, type SearchEntry } from "./search.ts";

/**
 * Rule-based website assistant. It answers only from the site's own content
 * (the search index) and fixed, compliant replies: it never quotes rates or
 * fees and never promises approval. Runs entirely in the browser.
 */
export interface ChatLink {
  label: string;
  href: string;
}

export interface ChatReply {
  text: string;
  links: ChatLink[];
}

export interface ChatContact {
  phones: string[];
  whatsappHref: string | null;
  email: string | null;
  address: string | null;
  hours: string | null;
}

const ENQUIRY: ChatLink = { label: "Make an enquiry", href: "/contact-us" };

const has = (text: string, pattern: RegExp) => pattern.test(text);

function contactLinks(contact: ChatContact): ChatLink[] {
  return [
    ...(contact.whatsappHref ? [{ label: "Chat on WhatsApp", href: contact.whatsappHref }] : []),
    ...(contact.phones[0] ? [{ label: `Call ${contact.phones[0]}`, href: `tel:${contact.phones[0].replace(/\s/g, "")}` }] : []),
    ENQUIRY,
  ];
}

const toLink = (e: SearchEntry): ChatLink => ({ label: e.title, href: e.href });

function related(entries: SearchEntry[], message: string, limit: number, skip: string[] = []): ChatLink[] {
  return searchEntries(entries, message, limit + skip.length)
    .results.filter((e) => !skip.includes(e.href))
    .slice(0, limit)
    .map(toLink);
}

function unique(links: ChatLink[]): ChatLink[] {
  return links.filter((l, i) => links.findIndex((x) => x.href === l.href) === i);
}

export const GREETING: ChatReply = {
  text: "Hello! I can help you find information on loan types, eligibility, documents and EMIs. What would you like to know?",
  links: [],
};

export function replyTo(rawMessage: string, entries: SearchEntry[], contact: ChatContact): ChatReply {
  const message = rawMessage.trim().toLowerCase();
  const wordCount = message.split(/\s+/).filter(Boolean).length;

  if (!message) return { text: "Please type a question, for example “documents for a home loan”.", links: [] };

  if (wordCount <= 4 && has(message, /^(hi|hii+|hello|hey|namaste|good (morning|afternoon|evening))\b/)) return GREETING;

  if (has(message, /\b(thanks|thank you|thx|ty)\b/)) {
    return { text: "You're welcome. Is there anything else I can help you find?", links: [] };
  }

  // Questions about our own fees ("do I pay you a fee?") are answered by the FAQ through search below.
  const aboutOurFee = has(message, /\b(pay you|your (fees?|charges?)|you charge)\b/);
  if (!aboutOurFee && has(message, /\b(interest|rates?|roi|fees?|charges?|processing|cheapest|lowest|commission)\b/)) {
    return {
      text: "We can't quote interest rates or fees here. Each lender sets its own rate, fees and terms after assessing your application, and confirms them in its Key Fact Statement. You can estimate an EMI with any rate you choose in our calculator, or ask us about your requirement.",
      links: unique([{ label: "EMI Calculator", href: "/emi-calculator" }, ...related(entries, message, 2), ENQUIRY]),
    };
  }

  if (has(message, /\b(guarantee[ds]?|approved?|approval|reject(ed|ion)?|sanction(ed)?)\b/)) {
    return {
      text: "We can't guarantee approval. RG Capital Solution is a loan marketplace, not a lender: the lending institution alone decides whether to approve a loan and on what terms. Our eligibility guide explains what lenders usually look at.",
      links: unique([{ label: "Loan Eligibility", href: "/eligibility" }, ...related(entries, message, 2), ENQUIRY]),
    };
  }

  if (has(message, /\b(call|phone|number|mobile|contact|whatsapp|talk|speak|human|person|agent|executive|address|location|visit|email|timings?|hours|open)\b/)) {
    const lines = [
      contact.phones.length ? `Phone: ${contact.phones.join(" / ")}` : "",
      contact.email ? `Email: ${contact.email}` : "",
      contact.address ? `Office: ${contact.address}` : "",
      contact.hours ? `Hours: ${contact.hours}` : "",
    ].filter(Boolean);
    return {
      text: `You can reach our team directly.\n${lines.join("\n")}`,
      links: unique([...contactLinks(contact), { label: "Contact Us page", href: "/contact-us" }]),
    };
  }

  if (has(message, /\b(types? of loans?|loan (types?|categories|options)|what loans|which loans|loans? (do )?you (offer|provide|have)|services)\b/)) {
    return {
      text: "These are the loan categories we can help you explore:",
      links: entries.filter((e) => e.type === "Loan").map(toLink),
    };
  }

  if (has(message, /\b(apply|application|enquiry|enquire|interested)\b/)) {
    return {
      text: "To get started, send us an enquiry with your requirement. It takes about a minute, is not a loan application and carries no obligation. A team member will contact you to explain the options.",
      links: unique([ENQUIRY, ...related(entries, message, 2), ...contactLinks(contact).filter((l) => l !== ENQUIRY)]),
    };
  }

  const { results, exact } = searchEntries(entries, message, 4);
  const top = results[0];
  if (top && exact) {
    if (top.type === "FAQ") {
      return { text: top.summary, links: unique([{ label: "Read this on the FAQ page", href: top.href }, ...results.slice(1, 3).map(toLink)]) };
    }
    return { text: "Here is what I found on our website:", links: results.slice(0, 4).map(toLink) };
  }
  return {
    text: results.length
      ? "I couldn't find an exact answer. These pages may help, or you can ask our team directly."
      : "Sorry, I couldn't find an answer to that. Our team can help you directly.",
    links: unique([...results.slice(0, 2).map(toLink), ...contactLinks(contact)]),
  };
}
