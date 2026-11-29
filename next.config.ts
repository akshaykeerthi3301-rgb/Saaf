import type { NextConfig } from "next";
import { cspReportOnly } from "./src/lib/csp";

const nextConfig: NextConfig = {
  // The local OCR (src/lib/parse/ocr.ts) uses a native canvas, a worker thread and a WASM engine. Bundling any of them
  // breaks them, so they load from node_modules at run time.
  serverExternalPackages: ["tesseract.js", "@napi-rs/canvas"],
  // …and the files they open BY PATH (the English language data, the WASM core, the worker script) are invisible to the
  // file tracer unless named — the same trap that once broke every PDF upload (see src/lib/parse/pdf.ts).
  outputFileTracingIncludes: {
    "/start": ["./node_modules/@tesseract.js-data/eng/4.0.0/**", "./node_modules/tesseract.js/src/**", "./node_modules/tesseract.js-core/**"],
  },
  experimental: {
    // Instant movement (TASK-340, founder 2026-11-30: "We need instant movement"). The client keeps a page it has
    // visited or prefetched for 60 s, so Recommended ⇄ New and page ⇄ page do not wait on the server again. Mutations
    // still refresh: every server action that changes data calls revalidatePath or router.refresh, which clears it.
    staleTimes: { dynamic: 60, static: 300 },
    serverActions: {
      // Next's own default is 1MB. The client only blocks résumés over
      // MAX_RESUME_BYTES (src/lib/parse/constants.ts) — anything between the
      // two silently hit the framework ceiling instead of the client's own
      // check, which is how a real upload went stuck with no error.
      //
      // ~~Set with margin over 5MB for multipart overhead: "8mb".~~ Corrected
      // 2026-09-23: Vercel caps a function request body at 4.5 MB regardless
      // of this value, so 8mb only made local dev accept what production
      // refuses. Matching the platform means `next dev` reproduces the
      // production failure instead of hiding it. The résumé cap is 4 MB.
      bodySizeLimit: "4.5mb",
    },
  },
  // The rest of the security headers live in vercel.json; this one needs the
  // environment, so it is built here. Report-only — see src/lib/csp.ts.
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy-Report-Only",
            value: cspReportOnly({
              sentryDsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
              posthogHost: process.env.NEXT_PUBLIC_POSTHOG_HOST,
            }),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
