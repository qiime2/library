// videos.json lists the playlists newest first (by their newest video). For
// now the channel's own feed ("Recent Uploads", type rss) goes last, since it
// has had no recent uploads; the Cancer Intervention Tutorial then comes
// first. Drop the reordering when the channel has new videos.
export async function load({ fetch }) {
  const response = await fetch(`/json/videos.json`);
  const all = await response.json();
  const videos = [
    ...all.filter((playlist: any) => playlist.type !== "rss"),
    ...all.filter((playlist: any) => playlist.type === "rss"),
  ];

  return {
    videos,
  };
}
