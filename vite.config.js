import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
    build: {
        // Trim the initial JS payload by splitting heavy libs into their own chunks.
        // Recharts + d3 + framer-motion dominate the bundle, so they cache separately
        // and don't have to be re-downloaded on app code changes.
        rollupOptions: {
            output: {
                manualChunks: {
                    react: ["react", "react-dom"],
                    motion: ["framer-motion"],
                    charts: ["recharts"],
                    radix: [
                        "@radix-ui/react-checkbox",
                        "@radix-ui/react-dialog",
                        "@radix-ui/react-progress",
                        "@radix-ui/react-slot",
                        "@radix-ui/react-switch",
                        "@radix-ui/react-tabs",
                    ],
                    icons: ["lucide-react"],
                },
            },
        },
        chunkSizeWarningLimit: 700,
    },
});
