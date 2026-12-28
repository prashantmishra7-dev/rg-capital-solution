"use client";

import { MessageCircle, Send, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { siteConfig } from "@/config/site";
import { GREETING, replyTo, type ChatContact, type ChatLink, type ChatReply } from "@/lib/chat";
import { loadSearchIndex } from "@/lib/search-client";
import { retranslate } from "@/lib/translate";
import { AssistantAvatar } from "./AssistantAvatar";

type NewMessage = { from: "bot"; reply: ChatReply } | { from: "user"; text: string };
type Message = NewMessage & { id: number };

const SUGGESTIONS = ["What loans do you offer?", "Documents needed", "Check eligibility", "EMI calculator", "Talk to a person"];

/** Floating chat assistant. Answers come from this website's own content; nothing typed is sent or stored. */
export function ChatWidget({ whatsappHref }: { whatsappHref: string | null }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLOListElement>(null);

  const nextId = useRef(0);
  const inputId = useId();
  const titleId = useId();
  const logLabelId = useId();

  const { contact } = siteConfig;
  const chatContact: ChatContact = { phones: contact.phones, whatsappHref, email: contact.email, address: contact.address, hours: contact.hours };

  useEffect(() => {
    logRef.current?.lastElementChild?.scrollIntoView({ block: "nearest" });
    retranslate();
  }, [messages.length]);

  const add = (m: NewMessage) => setMessages((prev) => [...prev, { ...m, id: nextId.current++ }]);

  const open = () => {
    if (!messages.length) add({ from: "bot", reply: GREETING });
    dialogRef.current?.showModal();
    inputRef.current?.focus();
    void loadSearchIndex().catch(() => undefined);
  };
  const close = () => dialogRef.current?.close();

  const ask = async (text: string) => {
    const question = text.trim().slice(0, 200);
    if (!question || thinking) return;
    add({ from: "user", text: question });
    setDraft("");
    setThinking(true);
    try {
      const entries = await loadSearchIndex();
      add({ from: "bot", reply: replyTo(question, entries, chatContact) });
    } catch {
      add({ from: "bot", reply: replyTo("contact", [], chatContact) });
    } finally {
      setThinking(false);
      inputRef.current?.focus();
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void ask(draft);
  };

  const renderLink = (l: ChatLink) => {
    if (l.href.startsWith("/") && !l.href.includes("#")) {
      return (
        <Link href={l.href} prefetch={false} className="chat-link" onClick={close}>
          {l.label}
        </Link>
      );
    }
    const external = l.href.startsWith("http");
    return (
      <a href={l.href} className="chat-link" onClick={close} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {l.label}
        {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
      </a>
    );
  };

  return (
    <>
      <button type="button" className="quick-contact__btn quick-contact__btn--chat" onClick={open} aria-haspopup="dialog" aria-label="Chat with us">
        <AssistantAvatar size={52} />
        <span className="chat-launcher__badge" aria-hidden="true">
          <MessageCircle size={13} strokeWidth={2.5} />
        </span>
      </button>
      <dialog
        ref={dialogRef}
        className="chat-dialog"
        aria-labelledby={titleId}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="chat-dialog__panel">
          <div className="chat-dialog__head">
            <AssistantAvatar size={40} />
            <div className="chat-dialog__intro">
              <p id={titleId} className="chat-dialog__title">
                <span translate="no" className="notranslate">{siteConfig.name}</span> <span>assistant</span>
              </p>
              <p className="chat-dialog__note">Automated answers from this website. Please don&apos;t share bank details or documents here.</p>
            </div>
            <button type="button" className="search-dialog__close" onClick={close} aria-label="Close chat">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="chat-log" role="log" aria-live="polite" aria-labelledby={logLabelId}>
            <span id={logLabelId} className="visually-hidden">
              Conversation
            </span>
            <ol ref={logRef} className="chat-log__list">
            {messages.map((m) =>
              m.from === "user" ? (
                <li key={m.id} className="chat-msg chat-msg--user">
                  <span className="visually-hidden">You: </span>
                  {m.text}
                </li>
              ) : (
                <li key={m.id} className="chat-msg chat-msg--bot">
                  <span className="visually-hidden">Assistant: </span>
                  <p className="chat-msg__text">{m.reply.text}</p>
                  {m.reply.links.length ? (
                    <ul className="chat-msg__links">
                      {m.reply.links.map((l) => (
                        <li key={l.href}>{renderLink(l)}</li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ),
            )}
            {thinking ? <li className="chat-msg chat-msg--bot">Looking that up…</li> : null}
          </ol>
          </div>
          <ul className="chat-suggestions" aria-label="Suggested questions">
            {SUGGESTIONS.map((s) => (
              <li key={s}>
                <button type="button" className="chat-chip" onClick={() => void ask(s)} disabled={thinking}>
                  {s}
                </button>
              </li>
            ))}
          </ul>
          <form className="chat-form" onSubmit={onSubmit}>
            <label htmlFor={inputId} className="visually-hidden">
              Type your question
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              enterKeyHint="send"
              autoComplete="off"
              maxLength={200}
              placeholder="Type your question"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <button type="submit" className="chat-send" aria-label="Send" disabled={thinking || !draft.trim()}>
              <Send size={18} aria-hidden="true" />
            </button>
          </form>
        </div>
      </dialog>
    </>
  );
}
