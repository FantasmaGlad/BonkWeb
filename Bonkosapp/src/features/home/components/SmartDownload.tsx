import { PATHS } from "../../../app/routes";
import { localLogo } from "../../../data/logos";
import { buildSystem, OS_GROUPS } from "../../../data/platforms";
import { useLanguage, useText } from "../../../i18n/I18nProvider";
import { Link } from "../../../router/Link";
import { sizeLabel } from "../../../shared/catalog/format";
import { buttonClass } from "../../../shared/components/button";
import { CommandBlock } from "../../../shared/components/CommandBlock";
import { Logo } from "../../../shared/components/Logo";
import { isOtherDevice } from "../../../shared/machine/detect";
import { archLabel } from "../../../shared/machine/processor";
import { useSmartDownload } from "../hooks/useSmartDownload";
import styles from "./SmartDownload.module.css";
import { SystemMenu } from "./SystemMenu";

export function SmartDownload() {
  const text = useText();
  const { machine, suggestion, manager, choices, managers, choose } = useSmartDownload();
  const group =
    suggestion && OS_GROUPS.find((candidate) => candidate.os === suggestion.platform.os);

  return (
    <div className={styles.smart}>
      {manager ? <CommandBlock value={manager.manager.install} /> : null}
      <p className={styles.actions}>
        {manager ? null : suggestion && group ? (
          <a className={buttonClass("primary", true)} href={suggestion.build.url}>
            <Logo src={localLogo(group.logo)} size={28} />
            {text.home.downloadFor(group.name)}
            <small>
              <bdi>{suggestion.build.format}</bdi>
            </small>
          </a>
        ) : (
          <Link className={buttonClass("primary", true)} to={`${PATHS.download}#apps`}>
            {text.home.download}
          </Link>
        )}
        <Link className={buttonClass("secondary", true)} to={PATHS.marketplace}>
          {text.home.explore}
        </Link>
      </p>
      <div className={styles.detail}>
        <Summary machine={machine} suggestion={suggestion} manager={manager} />
        <SystemMenu
          choices={choices}
          managers={managers}
          selected={manager?.id ?? suggestion?.id}
          os={manager?.manager.os ?? suggestion?.platform.os}
          onChoose={choose}
        />
      </div>
    </div>
  );
}

function Summary({
  machine,
  suggestion,
  manager,
}: Pick<ReturnType<typeof useSmartDownload>, "machine" | "suggestion" | "manager">) {
  const text = useText();
  const language = useLanguage();
  const group = OS_GROUPS.find((candidate) => candidate.os === suggestion?.platform.os);
  const detected = OS_GROUPS.find((candidate) => candidate.os === machine.os);
  if (manager) {
    return <span>{`${manager.manager.scope} · ${manager.manager.name}`}</span>;
  }
  if (suggestion && group) {
    const facts = [
      archLabel(text.install, suggestion.build.arch),
      sizeLabel(suggestion.build.size, language),
      buildSystem(group.os, suggestion.build),
    ];
    return <span>{facts.filter(Boolean).join(" · ")}</span>;
  }
  if (machine.os === "pending") {
    return null;
  }
  if (detected) {
    return <span>{`${text.home.detected} ${detected.name}`}</span>;
  }
  return (
    <span>{isOtherDevice(navigator.userAgent) ? text.home.otherDevice : text.home.unknown}</span>
  );
}
