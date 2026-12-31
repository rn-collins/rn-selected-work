import { readFile } from "node:fs/promises";
import path from "node:path";
import { visiblePost } from "../../../../../lib/post-pages";

// Print-ready PDFs for a post's "Download" button (RN, Dec 26). They sit under data/, behind the same gate as the page
// and its slides, so none can be fetched before the post's date. Only files named in the post's downloads list are served.
export async function GET(_: Request, { params }: { params: Promise<{ slug: string; file: string }> }) {
  const { slug, file } = await params;
  const post = visiblePost(slug);
  const pdf = !!post?.downloads?.some((d) => d.file === file) && /^[\w.-]+\.pdf$/.test(file);
  const clip = post?.clip?.file === file && /^[\w.-]+\.mp4$/.test(file);
  if (!post || !(pdf || clip)) return new Response("Not found", { status: 404 });
  let body: Buffer;
  try { body = await readFile(path.join(process.cwd(), "data", "post-pages", post.slug, "files", file)); } catch { return new Response("Not found", { status: 404 }); }
  if (clip) return new Response(new Uint8Array(body), { headers: { "Content-Type": "video/mp4", "Cache-Control": "public, max-age=3600" } });
  return new Response(new Uint8Array(body), { headers: {
    "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${file}"`, "Cache-Control": "public, max-age=3600",
  } });
}
