// The home page: the distributions from index.json (npm-scripts/99-update-index.ts),
// everything else from the Stacks page's stacks.json (2-update-stacks.ts),
// whose sections the page leaves out if it's missing.
export async function load({ fetch }) {
  const [index, stacks] = await Promise.all([
    fetch(`/json/index.json`).then((response) => response.json()),
    fetch(`/json/stacks.json`)
      .then((response) => (response.ok ? response.json() : {}))
      .catch(() => ({})),
  ]);
  return { distros: index.distros, stacks };
}
