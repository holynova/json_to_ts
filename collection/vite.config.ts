import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import standalone from "./src/standalone.json";

const redirects = standalone.flatMap(({ path, url }) => [
  [path, url], [path + "/", url],
]);

export default defineConfig({
  plugins: [react(), {
    name: "standalone-tools",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const target = redirects.find(([path]) => req.url?.split("?")[0] === path);
        if (!target) return next();
        res.writeHead(302, { Location: target[1] });
        res.end();
      });
    },
    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "_redirects",
        source: redirects.map(([path, url]) => path + " " + url + " 302\n").join(""),
      });
    },
  }],
  base: "/",
  json: { stringify: true },
});
