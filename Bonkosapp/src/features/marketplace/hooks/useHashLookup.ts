import { useState } from "react";
import { localized } from "../../../i18n/language";
import { type Params, patchSearch } from "../../../router/address";
import { useLocation, useNavigate } from "../../../router/Router";
import { useCatalog } from "../../../shared/hooks/useCatalog";
import { answerTo, hashOfFragment, readHash, withoutLastBreaks } from "../lib/hash";

export function useHashLookup() {
  const { language, path, search, hash: fragment } = useLocation();
  const navigate = useNavigate();
  const catalog = useCatalog();
  const written = hashOfFragment(fragment);
  const [draft, setDraft] = useState({ typed: written, shared: written });
  const shared = fragment && !written ? draft.shared : written;
  const current = draft.shared === shared ? draft : { typed: shared, shared };
  if (current !== draft) {
    setDraft(current);
  }
  const reading = readHash(current.typed);

  const change = (entered: string, patch: Params = {}) => {
    const line = withoutLastBreaks(entered);
    const next = readHash(line);
    const hash = next.kind === "hash" ? next.hash : "";
    const typed = hash && line.includes("\n") ? hash : line;
    const query = patchSearch(search, patch);
    setDraft({ typed, shared: hash });
    if (hash !== written || query !== patchSearch(search, {})) {
      navigate(`${localized(path, language)}${query}${hash ? `#${hash}` : ""}`, {
        replace: true,
      });
    }
  };

  return {
    typed: current.typed,
    shared: current.shared,
    answer: answerTo(reading, catalog),
    change,
    forget: () => setDraft({ typed: "", shared: "" }),
  };
}
