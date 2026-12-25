import type { KeyboardEvent } from "react";
import { PATHS } from "../../../app/routes";
import { useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import type { CatalogImage } from "../../../types/catalog";
import { useHashLookup } from "../hooks/useHashLookup";
import { PARAMS } from "../lib/filter";
import type { HashAnswer } from "../lib/hash";
import styles from "./HashLookup.module.css";

const FIELD = "hash-lookup";
const HELP = `${FIELD}-help`;
const ANSWER = `${FIELD}-answer`;

export function HashLookup() {
  const text = useText().market.hash;
  const { typed, answer, change } = useHashLookup();
  const invalid = answer.kind === "invalid";
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Enter") {
      event.preventDefault();
    } else if (event.key === "Escape") {
      change("");
    }
  };
  return (
    <div className={styles.lookup}>
      <label htmlFor={FIELD}>{text.label}</label>
      <textarea
        id={FIELD}
        className={styles.field}
        dir="ltr"
        rows={1}
        wrap="off"
        value={typed}
        aria-describedby={HELP}
        aria-invalid={invalid || undefined}
        aria-errormessage={invalid ? ANSWER : undefined}
        autoCapitalize="off"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        onChange={(event) => change(event.target.value)}
        onKeyDown={onKeyDown}
      />
      <p id={HELP} className="note">
        {text.help}
      </p>
      <div id={ANSWER} className={styles.answer} aria-live="polite">
        <Answer answer={answer} />
      </div>
    </div>
  );
}

function Answer({ answer }: { answer: HashAnswer }) {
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
        <Link
          to={PATHS.marketplace}
          params={{ [PARAMS.system]: image.family, [PARAMS.image]: image.id }}
        >
          {text.view}
        </Link>
        <a href={image.url ?? image.official_page ?? image.homepage}>{text.official}</a>
      </p>
    </>
  );
}
