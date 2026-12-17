const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "bonk-site",
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

export async function get(url) {
  const response = await fetch(url, { headers });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  return response;
}

export async function download(url) {
  return Buffer.from(await (await get(url)).arrayBuffer());
}
