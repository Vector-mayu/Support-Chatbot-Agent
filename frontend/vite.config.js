import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const appPort = Number(env.VITE_APP_PORT || 5173);
  const apiTarget = env.VITE_API_TARGET || "http://localhost:4000";

  return {
    root: "frontend",
    plugins: [react()],
    build: {
      outDir: "../dist",
      emptyOutDir: true,
    },
    server: {
      port: appPort,
      proxy: {
        "/api": apiTarget,
      },
    },
  };
});
