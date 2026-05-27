import { useEffect } from "react";
import { useStore } from "@/store/useStore";

/**
 * Mirrors the persisted `theme` state to the <html> class list and the
 * browser meta theme-color so OS chrome matches.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useStore((s) => s.theme);
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
    const meta = document.querySelector(
      'meta[name="theme-color"]',
    ) as HTMLMetaElement | null;
    if (meta) meta.content = theme === "dark" ? "#0f0f17" : "#7c3aed";
  }, [theme]);
  return <>{children}</>;
}
