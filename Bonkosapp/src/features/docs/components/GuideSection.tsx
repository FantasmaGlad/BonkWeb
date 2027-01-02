import { CommandBlock } from "../../../shared/components/CommandBlock";
import { InlineText } from "../../../shared/components/InlineText";
import { Rows } from "../../../shared/components/Rows";
import type { GuideBlock, GuidePart } from "../../../types/guide";
import { GuideFigure } from "./GuideFigure";
import styles from "./GuideSection.module.css";

const contentOf = (block: GuideBlock): string | undefined => {
  switch (block.kind) {
    case "text":
      return block.text;
    case "steps":
      return block.items[0];
    case "command":
      return block.value;
    case "rows":
      return block.rows[0]?.term;
    case "figure":
      return block.figure.id;
  }
};

const keyOf = (block: GuideBlock): string => `${block.kind}:${contentOf(block)}`;

function Block({ block, first }: { block: GuideBlock; first: boolean }) {
  switch (block.kind) {
    case "text":
      return (
        <p>
          <InlineText text={block.text} />
        </p>
      );
    case "steps":
      return (
        <ol start={block.start}>
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </ol>
      );
    case "command":
      return <CommandBlock value={block.value} />;
    case "rows":
      return <Rows rows={block.rows} />;
    case "figure":
      return <GuideFigure block={block} first={first} />;
  }
}

export function GuideSection({
  guide,
  first,
}: {
  guide: GuidePart;
  first?: GuideBlock | undefined;
}) {
  const title = `${guide.id}-title`;
  return (
    <section id={guide.id} className={styles.guide} aria-labelledby={title}>
      <h2 id={title}>{guide.title}</h2>
      {guide.summary ? <p className={styles.summary}>{guide.summary}</p> : null}
      {guide.blocks.map((block) => (
        <Block key={keyOf(block)} block={block} first={block === first} />
      ))}
    </section>
  );
}
