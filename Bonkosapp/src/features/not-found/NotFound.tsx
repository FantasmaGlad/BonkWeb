import { PATHS } from "../../app/routes";
import { useText } from "../../i18n/I18nProvider";
import { Link } from "../../router/Link";
import { buttonClass } from "../../shared/components/button";
import styles from "./NotFound.module.css";

export function NotFound() {
  const text = useText().notFound;
  return (
    <div className={styles.page}>
      <h1>{text.title}</h1>
      <p className="lead">{text.lead}</p>
      <p className={styles.home}>
        <Link className={buttonClass("primary")} to={PATHS.home}>
          {text.home}
        </Link>
      </p>
    </div>
  );
}
