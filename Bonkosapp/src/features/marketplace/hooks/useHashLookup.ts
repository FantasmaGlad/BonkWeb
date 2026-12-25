import { useState } from "react";
import { localized } from "../../../i18n/language";
import { useLocation, useNavigate } from "../../../router/Router";
import { useCatalog } from "../../../shared/hooks/useCatalog";
import { answerTo, hashOfFragment, readHash } from "../lib/hash";

export function useHashLookup() {
  const { language, path, search, hash: fragment } = useLocation();
  const navigate = useNavigate();
  const catalog = useCatalog();
  const shared = hashOfFragment(fragment);
  const [draft, setDraft] = useState({ typed: shared, shared });
  const current = draft.shared === shared ? draft : { typed: shared, shared };
  if (current !== draft) {
    setDraft(current);
  }
  const reading = readHash(current.typed);

  const change = (entered: string) => {
    const line = entered.replace(/[\r\n]+$/, "");
    const next = readHash(line);
    const hash = next.kind === "hash" ? next.hash : "";
    const typed = hash && line.includes("\n") ? hash : line;
    setDraft({ typed, shared: hash });
    if (hash !== shared) {
      navigate(`${localized(path, language)}${search}${hash ? `#${hash}` : ""}`, {
        replace: true,
      });
    }
  };

  return { typed: current.typed, answer: answerTo(reading, catalog), change };
}
