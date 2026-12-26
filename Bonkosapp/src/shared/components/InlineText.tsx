import { NOT_FOUND_ROUTE, routeOf } from "../../app/routes";
import { Link } from "../../router/Link";
import { parseInline } from "../text/inline";

const isPage = (href: string): boolean =>
  href.startsWith("/") && routeOf(href.split("#")[0] ?? "").view !== NOT_FOUND_ROUTE.view;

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
