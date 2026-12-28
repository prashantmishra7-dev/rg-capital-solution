"use client";

import { ChevronRight, Lock, MessageCircle, Send, X } from "lucide-react";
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

/**
 * The greeting bubble next to the chat button appears once, a few seconds after the site loads.
 * The chat stays mounted while visitors move between pages, so it doesn't come back on every page.
 * Nothing is written to browser storage.
 */
const NUDGE_DELAY_MS = 5000;
/** A short pause before each answer, so replies don't appear abruptly (animations on only). */
const TYPING_MS = 550;
/** Matches the closing animation in custom.css. */
const CLOSE_MS = 180;

const motionOk = () => document.documentElement.classList.contains("motion-ok");
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** Floating chat assistant. Answers come from this website's own content; nothing typed is sent or stored. */
export function ChatWidget({ whatsappHref }: { whatsappHref: string | null }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [closing, setClosing] = useState(false);
  const [nudge, setNudge] = useState(false);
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
    logRef.current?.lastElementChild?.scrollIntoView({ block: "nearest", behavior: motionOk() ? "smooth" : "auto" });
    retranslate();
  }, [messages.length, thinking]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!dialogRef.current?.open) {
        setNudge(true);
        retranslate();
      }
    }, NUDGE_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const hideNudge = () => setNudge(false);

  const add = (m: NewMessage) => setMessages((prev) => [...prev, { ...m, id: nextId.current++ }]);

  const open = () => {
    hideNudge();
    if (!messages.length) add({ from: "bot", reply: GREETING });
    setClosing(false);
    dialogRef.current?.showModal();
    inputRef.current?.focus();
    void loadSearchIndex().catch(() => undefined);
  };

  const close = () => {
    const dialog = dialogRef.current;
    if (!dialog?.open) return;
    if (!motionOk()) {
      dialog.close();
      return;
    }
    setClosing(true);
    setTimeout(() => {
      dialog.close();
      setClosing(false);
    }, CLOSE_MS);
  };

  const ask = async (text: string) => {
    const question = text.trim().slice(0, 200);
    if (!question || thinking) return;
    add({ from: "user", text: question });
    setDraft("");
    setThinking(true);
    try {
      const [entries] = await Promise.all([loadSearchIndex(), wait(motionOk() ? TYPING_MS : 0)]);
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
    const content = (
      <>
        <span>{l.label}</span>
        <ChevronRight size={16} aria-hidden="true" className="chat-link__icon" />
      </>
    );
    if (l.href.startsWith("/") && !l.href.includes("#")) {
      return (
        <Link href={l.href} prefetch={false} className="chat-link" onClick={close}>
          {content}
        </Link>
      );
    }
    const external = l.href.startsWith("http");
    return (
      <a href={l.href} className="chat-link" onClick={close} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
        {content}
        {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
      </a>
    );
  };

  return (
    <>
      <div className="chat-launcher-wrap">
        {nudge ? (
          <div className="chat-nudge">
            <button type="button" className="chat-nudge__text" onClick={open}>
              <strong>Hi there!</strong> Need help finding the right loan?
            </button>
            <button type="button" className="chat-nudge__close" onClick={hideNudge} aria-label="Dismiss chat greeting">
              <X size={14} aria-hidden="true" />
            </button>
          </div>
        ) : null}
        <button
          type="button"
          className={`quick-contact__btn quick-contact__btn--chat chat-launcher${messages.length ? "" : " chat-launcher--new"}`}
          onClick={open}
          aria-haspopup="dialog"
          aria-label="Chat with us"
        >
          <AssistantAvatar size={52} />
          <span className="chat-launcher__badge" aria-hidden="true">
            <MessageCircle size={12} strokeWidth={2.5} />
          </span>
        </button>
      </div>
      <dialog
        ref={dialogRef}
        className={closing ? "chat-dialog is-closing" : "chat-dialog"}
        aria-labelledby={titleId}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <div className="chat-dialog__panel">
          <div className="chat-dialog__head">
            <span className="chat-avatar">
              <AssistantAvatar size={44} />
              <span className="chat-avatar__status" aria-hidden="true" />
            </span>
            <div className="chat-dialog__intro">
              <p id={titleId} className="chat-dialog__title">
                <span translate="no" className="notranslate">{siteConfig.name}</span> <span>assistant</span>
              </p>
              <p className="chat-dialog__status">Online · instant answers</p>
            </div>
            <button type="button" className="chat-dialog__close" onClick={close} aria-label="Close chat">
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="chat-log" role="log" aria-live="polite" aria-labelledby={logLabelId}>
            <span id={logLabelId} className="visually-hidden">
              Conversation
            </span>
            <p className="chat-log__notice">
              <Lock size={12} aria-hidden="true" />
              <span>Automated answers from this website. Please don&apos;t share bank details or documents here.</span>
            </p>
            <ol ref={logRef} className="chat-log__list">
              {messages.map((m) =>
                m.from === "user" ? (
                  <li key={m.id} className="chat-row chat-row--user">
                    <div className="chat-msg chat-msg--user">
                      <span className="visually-hidden">You: </span>
                      {m.text}
                    </div>
                  </li>
                ) : (
                  <li key={m.id} className="chat-row chat-row--bot">
                    <AssistantAvatar size={28} />
                    <div className="chat-msg chat-msg--bot">
                      <span className="visually-hidden">Assistant: </span>
                      <p className="chat-msg__text">{m.reply.text}</p>
                      {m.reply.links.length ? (
                        <ul className="chat-msg__links">
                          {m.reply.links.map((l) => (
                            <li key={l.href}>{renderLink(l)}</li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </li>
                ),
              )}
              {thinking ? (
                <li className="chat-row chat-row--bot">
                  <AssistantAvatar size={28} />
                  <div className="chat-msg chat-msg--bot chat-typing">
                    <span className="visually-hidden">Looking that up…</span>
                    <span className="chat-typing__dot" aria-hidden="true" />
                    <span className="chat-typing__dot" aria-hidden="true" />
                    <span className="chat-typing__dot" aria-hidden="true" />
                  </div>
                </li>
              ) : null}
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
            <div className="chat-form__field">
              <input
                ref={inputRef}
                id={inputId}
                type="text"
                enterKeyHint="send"
                autoComplete="off"
                maxLength={200}
                placeholder="Type your question…"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button type="submit" className="chat-send" aria-label="Send" disabled={thinking || !draft.trim()}>
                <Send size={17} aria-hidden="true" />
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </>
  );
}
