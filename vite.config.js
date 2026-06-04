import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, mode }) => {
  const isVercel = process.env.VERCEL === "1";
  const isLocalBuild = mode === "preview-local";

  return {
    plugins: [react()],
    base: command === "build" && !isVercel && !isLocalBuild ? "/mapricado/" : "/",
    build: {
      outDir: isVercel || isLocalBuild ? "dist" : "docs",
    },
  };
});
