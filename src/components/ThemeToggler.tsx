"use client";
import { useTheme } from "next-themes";
import { useEffect, useState, useSyncExternalStore } from "react";
import { MdLightMode , MdNightlightRound  } from "react-icons/md";

const subscribe = () => () => { };

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false)
  // const mounted = useSyncExternalStore(subscribe, () => true, () => false);

  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) return <div className="size-9" />; // reserves space, avoids layout shift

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