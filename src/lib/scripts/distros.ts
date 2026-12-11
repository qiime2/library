// What the install page (/install) shows for each distribution besides
// distros.json's title.

// Each distribution's logo: the cover of its book on the Stacks page
// (/stacks), the `rachis` stamp for tiny, and a biohazard symbol for
// pathogenome.
export const logos: Record<string, string> = {
  qiime2: "/stacks/covers/qiime2-square.svg",
  moshpit: "/stacks/covers/moshpit.svg",
  tiny: "/stacks/covers/rachis-stamp.svg",
  pathogenome: "/biohazard.svg",
};
