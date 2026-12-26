const STEP_MS = 10;

async function complete(container, path, limitMs) {
  const end = Date.now() + limitMs;
  const whole = () =>
    container.querySelector("main h1")?.textContent &&
    !container.querySelector('[aria-busy="true"]');
  while (!whole()) {
    if (Date.now() > end) {
      throw new Error(`${path}: main without a title, or not whole`);
    }
    await new Promise((resolve) => setTimeout(resolve, STEP_MS));
  }
}

export async function render(entry, path, catalog, text, limitMs = 10_000) {
  document.body.innerHTML = '<div id="root"></div>';
  const container = document.getElementById("root");
  const root = entry.mount(container, catalog, text);
  try {
    await complete(container, path, limitMs);
    const html = container.innerHTML;
    const leaked = entry.visitorTexts(html, text);
    if (leaked.length > 0) {
      throw new Error(`${path}: text that depends on the visitor: ${leaked.join(", ")}`);
    }
    return html;
  } finally {
    root.unmount();
  }
}
