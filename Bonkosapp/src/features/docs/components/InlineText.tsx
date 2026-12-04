import { PATHS } from "../../../app/routes";
import { Link } from "../../../router/Link";
import { parseInline } from "../lib/inline";

const PAGES = new Set(Object.values(PATHS));

const isPage = (href: string): boolean => PAGES.has(href.split("#")[0] ?? "");

/** Pages of this application go through the router; the rest, static pages included, are plain links. */
export function InlineText({ text }: { text: string }) {
  return (
    <>
      {parseInline(text).map((part, index) => {
        const key = `${index}-${part.text}`;
        if (part.kind === "code") {
          return <code key={key}>{part.text}</code>;
        }
        if (part.kind === "link") {
          return isPage(part.href) ? (
            <Link key={key} to={part.href}>
              {part.text}
            </Link>
          ) : (
            <a key={key} href={part.href}>
              {part.text}
            </a>
          );
        }
        return part.text;
      })}
    </>
  );
}
