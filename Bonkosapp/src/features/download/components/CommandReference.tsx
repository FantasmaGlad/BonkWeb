import {
  COMMANDS,
  commandNamed,
  ESSENTIAL_FLOW,
  isCommonFlag,
  REFERENCE_COMMANDS,
} from "../../../data/commands";
import type { CommandTexts } from "../../../i18n/commandTexts";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { said } from "../../../i18n/language";
import { CommandBlock } from "../../../shared/components/CommandBlock";
import { InlineText } from "../../../shared/components/InlineText";
import { useLoaded } from "../../../shared/hooks/useLoaded";
import type { CommandEntry } from "../../../types/command";
import styles from "./CommandReference.module.css";
import { OptionRows, type SaidText } from "./OptionRows";

function Entry({ entry, textOf }: { entry: CommandEntry; textOf: SaidText }) {
  const text = useText().install;
  const common = entry.options.filter((row) => isCommonFlag(row.flag));
  const advanced = entry.options.filter((row) => !isCommonFlag(row.flag));
  return (
    <details className={styles.entry}>
      <summary>
        <code>{[entry.command, ...entry.args.map((row) => row.flag)].join(" ")}</code>
        <span>
          <InlineText text={textOf(entry.text)} />
        </span>
      </summary>
      <div className={styles.body}>
        {entry.args.length ? (
          <>
            <h4>{text.arguments}</h4>
            <OptionRows rows={entry.args} textOf={textOf} />
          </>
        ) : null}
        {common.length ? (
          <>
            <h4>{text.options}</h4>
            <OptionRows rows={common} textOf={textOf} />
          </>
        ) : null}
        {advanced.length ? (
          <details className={styles.advanced}>
            <summary>{text.advanced}</summary>
            <OptionRows rows={advanced} textOf={textOf} />
          </details>
        ) : null}
      </div>
    </details>
  );
}

export function CommandReference({ texts }: { texts: CommandTexts | Promise<CommandTexts> }) {
  const text = useText().install;
  const language = useLanguage();
  const translated = useLoaded(texts);
  const textOf: SaidText = (local) => translated[local.en] ?? said(local, language);
  const entries = REFERENCE_COMMANDS.flatMap((name) => commandNamed(name) ?? []);
  return (
    <>
      <h3>{text.flowTitle}</h3>
      <ol className={styles.flow}>
        {ESSENTIAL_FLOW.map(({ command, line }) => (
          <li key={line}>
            <p>
              <InlineText text={textOf(commandNamed(command)?.text ?? { en: "" })} />
            </p>
            <CommandBlock value={line} />
          </li>
        ))}
      </ol>
      <h3 className={styles.title}>{text.commandsTitle}</h3>
      <div className={styles.list}>
        {entries.map((entry) => (
          <Entry key={entry.command} entry={entry} textOf={textOf} />
        ))}
        <details className={styles.entry}>
          <summary>
            <span>{text.global}</span>
          </summary>
          <div className={styles.body}>
            <OptionRows rows={COMMANDS.global} textOf={textOf} />
          </div>
        </details>
      </div>
    </>
  );
}
