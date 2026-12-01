import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// VITE_BASE diisi otomatis oleh GitHub Actions.
// Saat `npm run dev` di komputer, nilainya "/" jadi tidak perlu diatur.
export default defineConfig({
  base: process.env.VITE_BASE || "/",
  plugins: [react()],
});