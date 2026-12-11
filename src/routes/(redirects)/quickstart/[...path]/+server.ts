import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

// The quickstart pages moved to /install on 2026-12-11; old links, with
// their distribution and query string, keep working.
export const GET: RequestHandler = async ({ params, url }) => {
  return redirect(308, "/install" + (params.path ? `/${params.path}` : "") + url.search);
};
