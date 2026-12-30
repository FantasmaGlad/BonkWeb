import { useText } from "../../../i18n/I18nProvider";
import { FirstScreen } from "../../../shared/components/FirstScreen";
import { InlineText } from "../../../shared/components/InlineText";
import { DownloadCount } from "./DownloadCount";
import styles from "./Hero.module.css";
import { ReleaseBadge } from "./ReleaseBadge";
import { SmartDownload } from "./SmartDownload";

export function Hero({ next }: { next: string }) {
  const text = useText();
  return (
    <FirstScreen labelledBy="hero-title" next={next} nextLabel={text.home.catalogTitle}>
      <div className={styles.body}>
        <div className={styles.text}>
          <h1 id="hero-title">{text.home.title}</h1>
          <p className="lead">{text.home.lead}</p>
          <SmartDownload />
          <p className={styles.first}>
            <InlineText text={text.common.firstDrive} />
          </p>
          <div className={styles.badges}>
            <ReleaseBadge />
            <DownloadCount />
          </div>
        </div>
        <img className={styles.art} src="/bonk.png" alt="" width="480" height="480" />
      </div>
    </FirstScreen>
  );
}
