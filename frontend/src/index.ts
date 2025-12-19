import { serve, file } from "bun";

const server = serve({
  port: process.env.PORT || 5002,
  async fetch(req) {
    const url = new URL(req.url);
    if (url.pathname === "/frontend.tsx" || url.pathname === "/src/frontend.tsx") {
      const result = await Bun.build({
        entrypoints: ["frontend/src/frontend.tsx"],
        target: "browser",
        define: {
          "process.env.REACT_APP_API_URL": JSON.stringify(process.env.REACT_APP_API_URL) || "undefined",
        },
      });
      return new Response(result.outputs[0]);
    }

    // Serve static files
    let filePath = "frontend/src" + url.pathname;
    let f = file(filePath);
    if (await f.exists()) return new Response(f);

    filePath = "frontend/public" + url.pathname;
    f = file(filePath);
    if (await f.exists()) return new Response(f);

    // Serve index.html for SPA routing
    return new Response(file("frontend/src/index.html"));
  },
});

console.log(`🚀 Server running at ${server.url}`);
