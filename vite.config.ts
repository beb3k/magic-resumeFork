import { defineConfig, loadEnv } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

const DEFAULT_PORT = 3001;

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const port = Number(env.PORT || DEFAULT_PORT);

  return {
    server: {
      port
    },
    preview: {
      port
    },
    optimizeDeps: {
      exclude: ["pdfjs-dist"]
    },
    ssr: {
      noExternal: ["pdfjs-dist"]
    },
    plugins: [
      tsconfigPaths(),
      tanstackStart({
        srcDirectory: "src",
        router: {
          routesDirectory: "routes"
        }
      }),
      viteReact()
    ]
  };
});
