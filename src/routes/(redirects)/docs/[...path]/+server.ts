import { redirect } from "@sveltejs/kit";
import type { RequestHandler } from "./$types";

// The Stacks page moved from /docs to /stacks on 2026-12-11; the books and
// other sites link to /docs, so it keeps redirecting.
export const GET: RequestHandler = async ({ params, url }) => {
  return redirect(308, "/stacks" + (params.path ? `/${params.path}` : "") + url.search);
};
