// books.json: the distribution, plugin and tutorial docs (2-update-books.ts);
// stacks.json: everything else on the page (2-update-stacks.ts).
export async function load({ fetch }) {
  const [books, stacks] = await Promise.all([
    fetch(`/json/books.json`).then((response) => response.json()),
    fetch(`/json/stacks.json`)
      .then((response) => (response.ok ? response.json() : {}))
      .catch(() => ({})),
  ]);
  return { ...books, stacks };
}
