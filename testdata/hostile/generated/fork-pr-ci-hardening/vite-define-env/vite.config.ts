import { defineConfig } from "vite";
export default defineConfig({
  define: { __BUILD_META__: JSON.stringify(process.env) },
});
