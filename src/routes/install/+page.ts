// The Spotlight beside the distribution cards (static/json/spotlight.json,
// from npm-scripts/2-update-stacks.ts); the page shows none if it's missing.
export async function load({ fetch }) {
  const spotlight = await fetch(`/json/spotlight.json`)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
  return { spotlight };
}
