// The distributions (static/json/distros.json) for /install and each
// distribution's page, and the Spotlight that the install layout shows beside
// them (static/json/spotlight.json, from npm-scripts/2-update-stacks.ts); the
// pages show no Spotlight if it's missing.
export async function load({ fetch }) {
  const response = await fetch(`/json/distros.json`);
  const spotlight = await fetch(`/json/spotlight.json`)
    .then((response) => (response.ok ? response.json() : null))
    .catch(() => null);
  return { ...(await response.json()), spotlight };
}
