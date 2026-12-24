import { Check, Sparkles } from "lucide-react";
import { CodeBlock } from "@/components/guide/CodeBlock";
import type { GuideBlock } from "@/data/guide";

/**
 * Renders every content block a Veda Guide chapter can contain — plain
 * language paragraphs, numbered steps, option cards, bullets, code, tables
 * and highlighted tips. Shared styling comes from the docs + hub stylesheets.
 */
export function GuideBlocks({ blocks }: { blocks: GuideBlock[] }) {
  return (
    <>
      {blocks.map((block, index) => {
        const key = `${block.type}-${index}`;

        if (block.type === "paragraphs") {
          return (
            <div className="guide-block" key={key}>
              {block.title ? <h3 className="guide-block-title">{block.title}</h3> : null}
              {block.paragraphs.map((paragraph) => (
                <p className="doc-paragraph guide-block-paragraph" key={paragraph.slice(0, 48)}>
                  {paragraph}
                </p>
              ))}
            </div>
          );
        }

        if (block.type === "steps") {
          return (
            <div className="guide-block" key={key}>
              {block.title ? <h3 className="guide-block-title">{block.title}</h3> : null}
              <ol className="doc-steps guide-steps">
                {block.items.map((item, stepIndex) => (
                  <li className="doc-step" key={item.title}>
                    <span className="doc-step-num" aria-hidden="true">
                      {stepIndex + 1}
                    </span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          );
        }

        if (block.type === "options") {
          return (
            <div className="guide-block" key={key}>
              {block.title ? <h3 className="guide-block-title">{block.title}</h3> : null}
              <div className="doc-options guide-options">
                {block.items.map((item) => (
                  <div className="doc-option" key={item.title}>
                    <div className="doc-option-head">
                      <h3>{item.title}</h3>
                      {item.meta ? <span>{item.meta}</span> : null}
                    </div>
                    <p>{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          );
        }

        if (block.type === "bullets") {
          return (
            <div className="guide-block" key={key}>
              {block.title ? <h3 className="guide-block-title">{block.title}</h3> : null}
              <ul className="guide-bullets">
                {block.items.map((item) => (
                  <li key={item}>
                    <span className="guide-bullet-icon" aria-hidden="true">
                      <Check size={13} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        }

        if (block.type === "code") {
          return (
            <div className="guide-block" key={key}>
              <CodeBlock
                label={block.title}
                language={block.language}
                caption={block.caption}
                lines={block.lines}
              />
            </div>
          );
        }

        if (block.type === "table") {
          return (
            <div className="guide-block" key={key}>
              {block.title ? <h3 className="guide-block-title">{block.title}</h3> : null}
              <div className="guide-table-wrap">
                <table className="guide-table">
                  <thead>
                    <tr>
                      {block.columns.map((column) => (
                        <th scope="col" key={column}>
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row) => (
                      <tr key={row.join("-")}>
                        {row.map((cell, cellIndex) => (
                          <td key={cell}>{cellIndex === 0 ? <strong>{cell}</strong> : cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        }

        return (
          <aside className="doc-tip guide-tip" key={key}>
            <span className="doc-tip-icon" aria-hidden="true">
              <Sparkles size={16} />
            </span>
            <div>
              <strong>{block.label}</strong>
              <p>{block.text}</p>
            </div>
          </aside>
        );
      })}
    </>
  );
}
