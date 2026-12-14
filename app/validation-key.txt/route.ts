export const dynamic = "force-dynamic";

/**
 * Pi domain ownership verification.
 *
 * Each Pi Developers app (Staging / Production) gets its own validation key, and both
 * apps may be served from the same code base, so the key is picked by the request host.
 * A per-project env var (VALIDATION_KEY) wins when it is set.
 */
const KEYS: Record<string, string> = {
  "piworks-studio.vercel.app":
    "d7c247401506365b24c84c8a2b54a31273669d4ef37d2f5dc9aa98fbb36d4b2941f9626ba700731dd4f83893b42369997432ecae403aa61a6eb21601288d4fd1",
  "piworks-studio-mainnet.vercel.app":
    "2c6dea6eeee011bb2817496440f20e95e4e3ec170b44387368ee12bfe221ebf84345cf204ba07c3adba377177e1e95aef3d142de9e64260c965657dd6fde0578",
};

export function GET(request: Request) {
  let host = "";
  try {
    host = new URL(request.url).host.toLowerCase();
  } catch {
    host = "";
  }
  const bare = host.replace(/^www\./, "");
  const key =
    process.env.VALIDATION_KEY?.trim() || KEYS[bare] || KEYS["piworks-studio.vercel.app"];

  return new Response(key, {
    status: 200,
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}
