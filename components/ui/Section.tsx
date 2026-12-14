import type { ReactNode } from "react";

type Tone = "default" | "white" | "subtle" | "navy";

export function Section({
  id,
  tone = "default",
  labelledBy,
  className,
  children,
  narrow,
}: {
  id?: string;
  tone?: Tone;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={["section", `section--${tone}`, className].filter(Boolean).join(" ")}>
      <div className={narrow ? "container container--narrow" : "container"}>{children}</div>
    </section>
  );
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
  align = "start",
  as: Tag = "h2",
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
  children?: ReactNode;
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag id={id}>{title}</Tag>
      {intro ? <p className="section-heading__intro">{intro}</p> : null}
      {children}
    </div>
  );
}
