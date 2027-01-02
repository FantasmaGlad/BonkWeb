import { PATHS } from "../../../app/routes";
import { ESSENTIAL_FLOW, VAULT_INIT_LINE } from "../../../data/commands";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import { type BootRoute, bootRoute, noteOf } from "../../../shared/catalog/boot";
import { sizeLabel, wholeNumber } from "../../../shared/catalog/format";
import { writable } from "../../../shared/catalog/images";
import { buttonClass } from "../../../shared/components/button";
import { CommandBlock } from "../../../shared/components/CommandBlock";
import { CopyButton } from "../../../shared/components/CopyButton";
import { InlineText } from "../../../shared/components/InlineText";
import type { CatalogImage } from "../../../types/catalog";
import { useBonkLink } from "../hooks/useBonkLink";
import { imageCommand, targetPlaceholder } from "../lib/command";
import { HashValue } from "./HashValue";
import styles from "./ImageActions.module.css";
import { StaleNote } from "./StaleNote";

const LIST_COMMAND = ESSENTIAL_FLOW[0]?.line ?? "";

export function ImageActions({ image }: { image: CatalogImage }) {
  const language = useLanguage();
  const link = useBonkLink(image);
  const command = imageCommand(image);
  const size = image.size_bytes ? sizeLabel(image.size_bytes, language) : undefined;
  return (
    <>
      <Links image={image} link={link} size={size} command={command} />
      <Route image={image} />
      {image.sha256 ? <Verification image={image} sha256={image.sha256} size={size} /> : null}
      {command ? <Terminal image={image} command={command} /> : null}
    </>
  );
}

function Route({ image }: { image: CatalogImage }) {
  const text = useText().market;
  const route = bootRoute(image);
  const note = noteOf(image);
  const translated = text.notes[note.text] ?? note.text;
  if (note.statesRoute) {
    return <p className="notice">{translated}</p>;
  }
  return (
    <>
      {text.routes[route] ? (
        <p className={route === "disc" ? "notice" : styles.note}>
          <InlineText text={text.routes[route]} />
        </p>
      ) : null}
      {translated ? <p className={styles.note}>{translated}</p> : null}
    </>
  );
}

function Terminal({ image, command }: { image: CatalogImage; command: string }) {
  const text = useText().market;
  const hints: Partial<Record<BootRoute, string>> = {
    vault: text.vaultHint(VAULT_INIT_LINE),
    disc: text.discHint,
  };
  const hint = hints[bootRoute(image)];
  return (
    <section className={styles.block} aria-labelledby="command-title">
      <h3 id="command-title">{text.command}</h3>
      <CommandBlock value={command} />
      <p className={styles.note}>{text.commandHint(targetPlaceholder(image), LIST_COMMAND)}</p>
      {hint ? (
        <p className={styles.note}>
          <InlineText text={hint} />
        </p>
      ) : null}
    </section>
  );
}

function Links({
  image,
  link,
  size,
  command,
}: {
  image: CatalogImage;
  link: string | undefined;
  size: string | undefined;
  command: string | undefined;
}) {
  const text = useText().market;
  return (
    <p className={styles.actions}>
      {link ? (
        <a className={buttonClass("primary")} href={link}>
          {text.openInBonk}
        </a>
      ) : null}
      {image.url ? (
        <a className={buttonClass(link ? "secondary" : "primary")} href={image.url}>
          {text.downloadImage}
          {size ? <small>{size}</small> : null}
        </a>
      ) : (
        <a className={buttonClass("secondary")} href={image.official_page ?? image.homepage}>
          {text.publisherPage}
        </a>
      )}
      {command ? (
        <Link to={`${PATHS.download}#apps`}>
          {link || !writable(image) ? text.getBonk : text.needsBonk}
        </Link>
      ) : null}
    </p>
  );
}

function Verification({
  image,
  sha256,
  size,
}: {
  image: CatalogImage;
  sha256: string;
  size: string | undefined;
}) {
  const text = useText().market;
  const language = useLanguage();
  return (
    <section className={styles.block} aria-labelledby="verification-title">
      <h3 id="verification-title">{text.verification}</h3>
      <dl className={styles.facts}>
        {image.size_bytes ? (
          <div>
            <dt className="note">{text.size}</dt>
            <dd>{`${text.bytes(wholeNumber(image.size_bytes, language))} (${size})`}</dd>
          </div>
        ) : null}
        <div>
          <dt className="note">SHA-256</dt>
          <dd>
            <HashValue sha256={sha256} />
            <CopyButton
              key={image.id}
              value={sha256}
              label={text.images.copy(image.id)}
              failed={text.images.copyFailed}
            />
          </dd>
        </div>
      </dl>
      <StaleNote image={image} />
    </section>
  );
}
