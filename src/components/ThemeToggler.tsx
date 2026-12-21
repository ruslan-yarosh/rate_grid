"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { MdLightMode, MdNightlightRound } from "react-icons/md";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return <div className="size-9" />;

  return (
    <button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle theme"
      className="size-9 rounded-lg border text-2xl flex justify-center items-center cursor-pointer"
    >
      {resolvedTheme === "dark"
        ? <MdNightlightRound />
        : <MdLightMode />}
    </button>
  );
}