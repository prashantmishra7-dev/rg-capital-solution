import { Info } from "lucide-react";
import type { ArticleBlock } from "@/types/content";

/** Renders structured article blocks. A CMS rich-text field can be mapped to these blocks later. */
export function ArticleBody({ blocks }: { blocks: ArticleBlock[] }) {
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "heading":
            return <h2 key={i} id={block.id}>{block.text}</h2>;
          case "paragraph":
            return <p key={i}>{block.text}</p>;
          case "list": {
            const List = block.ordered ? "ol" : "ul";
            return (
              <List key={i}>
                {block.items.map((item) => <li key={item}>{item}</li>)}
              </List>
            );
          }
          case "callout":
            return (
              <aside key={i} className="callout" aria-label={block.title}>
                <Info size={20} aria-hidden="true" />
                <div>
                  <p className="callout__title">{block.title}</p>
                  <p>{block.text}</p>
                </div>
              </aside>
            );
          case "formula":
            return (
              <figure key={i} className="formula">
                <p className="formula__label">{block.label}</p>
                <p className="formula__expr">{block.expression}</p>
                <figcaption>{block.explanation}</figcaption>
              </figure>
            );
          case "table":
            return (
              <div key={i} className="table-wrap" tabIndex={0} role="region" aria-label={block.caption}>
                <table className="data-table">
                  <caption>{block.caption}</caption>
                  <thead>
                    <tr>{block.headers.map((h) => <th scope="col" key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {block.rows.map(([first, ...cells]) => (
                      <tr key={first}>
                        <th scope="row">{first}</th>
                        {cells.map((c, j) => <td key={j}>{c}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
