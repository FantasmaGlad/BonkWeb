import { Fragment } from "react";
import { logoOf } from "../../../data/logos";
import { hasPage } from "../../../data/systemPages";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import type { Params } from "../../../router/address";
import { Link } from "../../../router/Link";
import { ramLabel } from "../../../shared/catalog/format";
import { Logo } from "../../../shared/components/Logo";
import type { SystemSummary } from "../../../types/system";
import { systemLink } from "../lib/systemLink";
import { desktopsIn } from "../lib/variants";
import styles from "./SystemCard.module.css";

const DESKTOPS_SHOWN = 3;
const USUAL_ARCH = "x86_64";

const useFacts = ({ images, architectures, memory, driveGb }: SystemSummary): string[] => {
  const text = useText().market;
  const language = useLanguage();
  const desktops = desktopsIn(images);
  const more = desktops.length - DESKTOPS_SHOWN;
  return [
    ...(architectures.includes(USUAL_ARCH) ? [] : architectures),
    ...desktops.slice(0, DESKTOPS_SHOWN).map((desktop) => text.desktops[desktop] ?? desktop),
    more > 0 ? `+${more}` : undefined,
    memory ? text.specRam(ramLabel(memory.value, language)) : undefined,
    driveGb ? text.specDrive(driveGb) : undefined,
  ].filter((fact) => fact !== undefined);
};

export function SystemCard({ system, params }: { system: SystemSummary; params: Params }) {
  const text = useText().market;
  const facts = useFacts(system);
  const { family, latest } = system;
  return (
    <li>
      <Link className={styles.card} {...systemLink(family.id, params)}>
        <Logo src={logoOf(family)} size={56} compact />
        <span className={styles.text}>
          <span className={styles.title}>
            <strong>{family.name}</strong>
            <span className="muted">
              {[latest.version, latest.channel === "lts" ? text.lts : undefined]
                .filter(Boolean)
                .join(" · ")}
            </span>
          </span>
          {text.systems[family.id] ? (
            <span className={styles.description}>{text.systems[family.id]}</span>
          ) : null}
          <span className="note">
            {facts.map((fact, index) => (
              <Fragment key={fact}>
                {index ? " · " : null}
                <bdi>{fact}</bdi>
              </Fragment>
            ))}
          </span>
        </span>
      </Link>
      {hasPage(family.id) ? null : (
        <a className="unscripted" href={latest.homepage}>
          {text.site}
        </a>
      )}
    </li>
  );
}
