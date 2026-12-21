export async function readFiles(urls, get) {
  const files = await Promise.all(
    urls.map(async (url) => {
      const response = await get(url);
      if (!response.ok) {
        throw new Error(`${url}: HTTP ${response.status}`);
      }
      return [url, new Uint8Array(await response.arrayBuffer())];
    }),
  );
  return new Map(files);
}

export const catalogResponder = (files) => (url) => {
  if (!files) {
    return new Promise(() => undefined);
  }
  const bytes = files.get(String(url));
  return Promise.resolve(bytes ? new Response(bytes) : new Response("", { status: 404 }));
};
