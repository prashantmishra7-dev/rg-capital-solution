import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/format";
import type { BlogArticle } from "@/types/content";

export function ArticleCard({ article, variant = "default", headingLevel = 3 }: { article: BlogArticle; variant?: "default" | "feature" | "compact"; headingLevel?: 2 | 3 }) {
  const Heading = `h${headingLevel}` as "h2" | "h3";
  return (
    <article className={`article-card article-card--${variant}`}>
      {variant !== "compact" ? (
        <div className="article-card__media">
          <Image
            src={article.image.src}
            alt=""
            width={article.image.width}
            height={article.image.height}
            sizes={variant === "feature" ? "(min-width: 64rem) 640px, 100vw" : "(min-width: 64rem) 360px, 100vw"}
          />
        </div>
      ) : null}
      <div className="article-card__body">
        <p className="article-card__meta">
          <span>{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readingMinutes} min read</span>
        </p>
        <Heading className="article-card__title">
          <Link href={`/blog/${article.slug}`} className="stretched-link">
            {article.title}
          </Link>
        </Heading>
        {variant !== "compact" ? <p className="article-card__excerpt">{article.excerpt}</p> : null}
        <p className="article-card__date">
          Updated <time dateTime={article.updatedOn}>{formatDate(article.updatedOn)}</time>
        </p>
      </div>
    </article>
  );
}
