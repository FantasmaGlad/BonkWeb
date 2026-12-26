import { PATHS } from "../../app/routes";
import { useText } from "../../i18n/I18nProvider";
import { Breadcrumb } from "../../shared/components/Breadcrumb";
import { GuideLinks } from "./components/GuideLinks";
import { GuideParts } from "./components/GuideParts";
import styles from "./Docs.module.css";

export function Docs() {
  const all = useText();
  const text = all.docs;
  return (
    <div className={styles.page}>
      <Breadcrumb trail={[{ label: "Bonk", to: PATHS.home }, { label: all.nav.docs }]} />
      <h1>{text.title}</h1>
      <p className="lead">{text.intro}</p>
      <GuideLinks />
      <GuideParts parts={text.guides} />
    </div>
  );
}
