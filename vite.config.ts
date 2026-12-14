import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

type ReleaseInfo = {
  deployEnv: string;
  sha: string;
  buildYear: number;
  policyDate: string | null;
  provisional: boolean;
};

function readRelease(): ReleaseInfo {
  try {
    return JSON.parse(readFileSync(new URL("./.release.json", import.meta.url), "utf8"));
  } catch {
    return {
      deployEnv: "local",
      sha: "local",
      buildYear: new Date().getFullYear(),
      policyDate: null,
      provisional: false,
    };
  }
}

const release = readRelease();

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: {
    __BUILD_YEAR__: JSON.stringify(release.buildYear),
    __POLICY_DATE__: JSON.stringify(release.policyDate),
    __POLICY_PROVISIONAL__: JSON.stringify(release.provisional),
    __RELEASE_SHA__: JSON.stringify(release.sha),
    __DEPLOY_ENV__: JSON.stringify(release.deployEnv),
  },
  ssr: {
    noExternal: ["react-helmet-async"],
  },
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : 5173,
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    manifest: !isSsrBuild,
    rollupOptions: {
      output: isSsrBuild
        ? {}
        : {
            manualChunks: {
              vendor: ["react", "react-dom", "react-router-dom"],
              motion: ["framer-motion"],
            },
          },
    },
  },
}));
