import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import https from "https";
import http from "http";

function instagramFeedPlugin() {
  return {
    name: "instagram-feed-plugin",
    configureServer(server) {
      // 1. Endpoint do Feed Oficial em Tempo Real
      server.middlewares.use("/api/instagram-feed", (req, res) => {
        const username = "joaodefurao";
        const options = {
          hostname: "www.instagram.com",
          path: `/api/v1/users/web_profile_info/?username=${username}`,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
            "X-IG-App-ID": "936619743392459",
            "Accept": "*/*",
            "Sec-Fetch-Site": "same-origin",
          },
        };

        https
          .get(options, (apiRes) => {
            let data = "";
            apiRes.on("data", (chunk) => (data += chunk));
            apiRes.on("end", () => {
              res.setHeader("Content-Type", "application/json");
              res.setHeader("Access-Control-Allow-Origin", "*");
              res.statusCode = apiRes.statusCode || 200;
              res.end(data);
            });
          })
          .on("error", (err) => {
            res.statusCode = 500;
            res.end(JSON.stringify({ error: err.message }));
          });
      });

      // 2. Proxy de Imagens do Instagram CDN (Remove bloqueio de Referer do Meta)
      server.middlewares.use("/api/instagram-image", (req, res) => {
        const parsedUrl = new URL(req.url, "http://localhost");
        const targetUrl = parsedUrl.searchParams.get("url");

        if (!targetUrl) {
          res.statusCode = 400;
          return res.end("Missing target url");
        }

        try {
          const client = targetUrl.startsWith("https") ? https : http;
          client.get(
            targetUrl,
            {
              headers: {
                "User-Agent":
                  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
                "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
              },
            },
            (imgRes) => {
              res.setHeader("Content-Type", imgRes.headers["content-type"] || "image/jpeg");
              res.setHeader("Cache-Control", "public, max-age=86400");
              res.setHeader("Access-Control-Allow-Origin", "*");
              res.statusCode = imgRes.statusCode || 200;
              imgRes.pipe(res);
            }
          ).on("error", (err) => {
            res.statusCode = 500;
            res.end("Image fetch error: " + err.message);
          });
        } catch (e) {
          res.statusCode = 500;
          res.end("Invalid URL: " + e.message);
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), instagramFeedPlugin()],
});
