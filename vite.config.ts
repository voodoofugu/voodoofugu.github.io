import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: [
        "index.html",
        "nexus-devtools/index.html",
        "nexus-devtools/privacy.html",
      ],
    },
    target: "es2022",
  },
});
