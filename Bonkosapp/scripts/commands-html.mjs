import { CATALOG_URL, COMMANDS_PAGE, MIRROR, PACKAGES, SITE, SOURCE } from "../src/data/links.ts";

const html = (text) =>
  String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const anchor = (path) => (path.length ? path.join("-") : "bonk");

const title = (path) => html(["bonk", ...path].join(" "));

const commandIndex = (all) =>
  all.map(({ path }) => `<a href="#${html(anchor(path))}">${title(path)}</a>`).join(" · ");

const commandSections = (all) =>
  all
    .map(
      ({ path, help }) => `<section id="${html(anchor(path))}">
<h2>${title(path)}</h2>
<pre><code>${html(help)}</code></pre>
</section>`,
    )
    .join("\n");

const errorRows = (errors) =>
  errors
    .map(
      (e) =>
        `<tr><td><code>${html(e.code)}</code></td><td>${html(e.exit_code)}</td><td>${html(e.title)}</td><td>${e.causes.map(html).join("<br>")}</td><td>${html(e.remedy)}</td></tr>`,
    )
    .join("\n");

export const commandsPage = ({ version, commands, errors }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bonk commands</title>
<meta name="description" content="Every Bonk command, its options and its error codes, as printed by Bonk ${html(version)}.">
<link rel="canonical" href="${SITE}${COMMANDS_PAGE}">
<link rel="icon" href="/favicon.ico">
<link rel="icon" href="/logo.svg" type="image/svg+xml">
<link rel="stylesheet" href="/commands/site.css">
</head>
<body>
<main>
<header>
<h1>Bonk commands</h1>
<p class="lead">Every command, its options and its error codes, as printed by Bonk ${html(version)}: <code>bonk &lt;command&gt; --help</code> and <code>bonk explain --json</code>.</p>
</header>
<section>
<h2>Commands</h2>
<p>${commandIndex(commands)}</p>
</section>
${commandSections(commands)}
<section id="errors">
<h2>Error codes</h2>
<table>
<thead><tr><th>Code</th><th>Exit</th><th>Error</th><th>Causes</th><th>Remedy</th></tr></thead>
<tbody>
${errorRows(errors)}
</tbody>
</table>
</section>
</main>
<footer>
<p><a href="${SITE}">${new URL(SITE).host}</a> · <a href="${SITE}/install/">Install</a> · <a href="${new URL(CATALOG_URL).origin}">catalog</a> · <a href="${PACKAGES}">packages</a> · <a href="${SOURCE}">GitHub</a> · <a href="${MIRROR}">GitLab (backup)</a></p>
</footer>
</body>
</html>
`;
