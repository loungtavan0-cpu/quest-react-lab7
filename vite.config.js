import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";

// ───────────────────────────────────────────────────────────────
// A tiny pretend "server" that runs inside `npm run dev`.
// You do NOT need to edit this file in Lab 7 — just call it with fetch().
//
//   GET /api/products            → the 8 products   (after ~1.2 seconds)
//   GET /api/products?empty=1    → []               (an empty list)
//   GET /api/products?fail=1     → HTTP 500 error
//   add &delay=3000 to make it slower (milliseconds)
// ───────────────────────────────────────────────────────────────
function mockApi() {
  return {
    name: "mock-api",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url.startsWith("/api/")) return next();
        const url = new URL(req.url, "http://localhost");
        const delay = Number(url.searchParams.get("delay") ?? 1200);

        setTimeout(() => {
          res.setHeader("Content-Type", "application/json; charset=utf-8");

          if (url.pathname !== "/api/products") {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: "Not found" }));
            return;
          }
          if (url.searchParams.get("fail")) {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: "Server error" }));
            return;
          }
          if (url.searchParams.get("empty")) {
            res.end("[]");
            return;
          }
          res.end(fs.readFileSync("server/products.json", "utf-8"));
        }, delay);
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), mockApi()],
});
