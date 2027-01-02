import { useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import type { CatalogImage } from "../../../types/catalog";
import { PARAMS } from "../lib/filter";
import type { HashAnswer as Answer } from "../lib/hash";
import { systemLink } from "../lib/systemLink";
import styles from "./HashAnswer.module.css";

export function HashAnswer({ id, answer }: { id: string; answer: Answer }) {
  return (
    <div id={id} className={styles.answer} aria-live="polite">
      <Said answer={answer} />
    </div>
  );
}

function Said({ answer }: { answer: Answer }) {
  const text = useText().market.hash;
  switch (answer.kind) {
    case "empty":
      return null;
    case "known":
      return <Known image={answer.image} />;
    case "invalid":
    case "failed":
      return <p className="notice">{text[answer.kind]}</p>;
    default:
      return <p>{text[answer.kind]}</p>;
  }
}

function Known({ image }: { image: CatalogImage }) {
  const text = useText().market.hash;
  const name = [`${image.name} ${image.version}`, image.edition, image.arch]
    .filter(Boolean)
    .join(" · ");
  return (
    <>
      <p>
        {text.known}{" "}
        <strong>
          <bdi dir="ltr">{name}</bdi>
        </strong>{" "}
        <code dir="ltr">{image.id}</code>
      </p>
      <p className={styles.links}>
        <Link {...systemLink(image.family, { [PARAMS.image]: image.id })}>{text.view}</Link>
        <a href={image.url ?? image.official_page ?? image.homepage}>{text.official}</a>
      </p>
    </>
  );
}
