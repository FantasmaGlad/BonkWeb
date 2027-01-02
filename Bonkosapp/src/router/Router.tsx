import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { type Language, localized, splitPath } from "../i18n/language";
import { buildHref, type Params, patchSearch } from "./address";
import { onStep } from "./step";

type Location = { language: Language; path: string; search: string; hash: string };
type NavigateOptions = { replace?: boolean; scroll?: boolean };
type RouterValue = Location & { navigate: (to: string, options?: NavigateOptions) => void };

const read = (): Location => ({
  ...splitPath(location.pathname),
  search: location.search,
  hash: location.hash,
});

const RouterContext = createContext<RouterValue>({ ...read(), navigate: () => undefined });

export function RouterProvider({ children }: { children: ReactNode }) {
  const [current, setCurrent] = useState(read);
  const shown = useRef(current.path);
  const still = useRef(false);

  useEffect(() => {
    const sync = () => setCurrent(read());
    addEventListener("popstate", sync);
    return () => removeEventListener("popstate", sync);
  }, []);

  const navigate = useCallback((to: string, options: NavigateOptions = {}) => {
    if (options.replace || onStep()) {
      history.replaceState(null, "", to);
    } else {
      history.pushState(null, "", to);
    }
    still.current = options.scroll === false;
    setCurrent(read());
  }, []);

  useEffect(() => {
    const target = current.hash ? document.getElementById(current.hash.slice(1)) : null;
    if (still.current) {
      still.current = false;
    } else if (target) {
      target.scrollIntoView?.({ behavior: "instant" });
    } else if (shown.current !== current.path) {
      scrollTo({ top: 0, behavior: "instant" });
    }
    shown.current = current.path;
  }, [current.path, current.hash]);

  const value = useMemo(() => ({ ...current, navigate }), [current, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useLocation = (): Location => useContext(RouterContext);
export const useNavigate = () => useContext(RouterContext).navigate;

export const useHref = () => {
  const { language } = useContext(RouterContext);
  return useCallback((to: string, params?: Params) => buildHref(to, language, params), [language]);
};

export const useSearchParams = () => {
  const { language, path, search, navigate } = useContext(RouterContext);
  const params = useMemo(() => new URLSearchParams(search), [search]);
  const set = useCallback(
    (patch: Params, options?: NavigateOptions) =>
      navigate(`${localized(path, language)}${patchSearch(search, patch)}`, options),
    [language, path, search, navigate],
  );
  return [params, set] as const;
};
