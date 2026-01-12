/// <reference types="vitest" />
import { resolve } from "path";
import { defineConfig, externalizeDepsPlugin } from "electron-vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()],
  },
  preload: {
    plugins: [externalizeDepsPlugin()],
  },
  renderer: {
    resolve: {
      alias: {
        "@renderer": resolve("src/renderer/src"),
      },
    },
    plugins: [react()],
    // @ts-ignore
    test: {
      globals: true,
      environment: "jsdom",
      setupFiles: "./src/renderer/src/setupTests.ts",
    },
  },
});
