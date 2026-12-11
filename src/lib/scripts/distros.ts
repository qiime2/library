// What the install page (/install) and the home page's "Install distributions"
// card show for each distribution besides distros.json's title.

// Each distribution's logo: the cover of its book on the Stacks page
// (/stacks), the `rachis` stamp for tiny, and a biohazard symbol for
// pathogenome.
export const logos: Record<string, string> = {
  qiime2: "/stacks/covers/qiime2-square.svg",
  moshpit: "/stacks/covers/moshpit.svg",
  tiny: "/stacks/covers/rachis-stamp.svg",
  pathogenome: "/biohazard.svg",
};

// One line each for the home page, shorter than distros.json's descriptions
// (which the install page shows). A distribution missing here gets its
// description there.
export const summaries: Record<string, string> = {
  qiime2: "Microbiome marker gene analysis, from raw sequence data to publication-quality visualizations and statistics.",
  moshpit: "Whole metagenome assembly, annotation, and analysis.",
  pathogenome: "Detection of viral genomes and antimicrobial-resistance genes in MAGs and contigs.",
  tiny: "A minimal installation of `rachis` for developers, to extend with their own plugins.",
};
