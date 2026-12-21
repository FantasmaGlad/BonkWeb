import { CommandBlock } from "../../../shared/components/CommandBlock";
import { InlineText } from "../../../shared/components/InlineText";
import type { Guide, GuideBlock } from "../../../types/guide";
import styles from "./GuideSection.module.css";

const keyOf = (block: GuideBlock): string =>
  `${block.kind}:${block.kind === "command" ? block.value : block.kind === "text" ? block.text : block.items[0]}`;

function Block({ block }: { block: GuideBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
    case "steps":
      return (
        <ol>
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </ol>
      );
    case "command":
      return <CommandBlock value={block.value} />;
  }
}

export function GuideSection({ guide }: { guide: Guide }) {
  const title = `${guide.id}-title`;
  return (
    <section id={guide.id} className={styles.guide} aria-labelledby={title}>
      <h2 id={title}>{guide.title}</h2>
      <p className={styles.summary}>{guide.summary}</p>
      {guide.blocks.map((block) => (
        <Block key={keyOf(block)} block={block} />
      ))}
    </section>
  );
}
