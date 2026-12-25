import { SITE } from "../src/data/links.ts";

export function fill(template, html, head, { tag, dir }) {
  const page = template
    .replace('<html lang="en">', `<html lang="${tag}" dir="${dir}">`)
    .replace(/<title>.*?<\/title>\s*/s, "")
    .replace(/<meta\s+name="description"[^>]*>\s*/s, "")
    .replace("</head>", `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);
  if (!page.includes(html)) {
    throw new Error("no root element in the template");
  }
  return page;
}

export function sitemap(pages) {
  const urls = pages.map(({ path, modified }) => {
    const date = modified ? `<lastmod>${modified}</lastmod>` : "";
    return `  <url><loc>${SITE}${path}</loc>${date}</url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
