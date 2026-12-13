import { useEffect, useState } from "react";
import { Moon, Recycle, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

function initialDark() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
  } catch { /* storage blocked */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function Navbar() {
  const [dark, setDark] = useState(initialDark);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch { /* ignore */ }
  }, [dark]);

  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-5">
      <a href="#" className="flex items-center gap-2 text-xl font-bold"><Recycle className="text-primary" /> E-CYCLE</a>
      <nav className="hidden gap-8 text-sm md:flex">
        <a href="#scan">Scan device</a><a href="#how">How it works</a><a href="#collectors">Collectors</a>
      </nav>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" aria-label="Toggle dark mode" onClick={() => setDark(!dark)}>
          {dark ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
        <Button asChild><a href="#scan">Try it</a></Button>
      </div>
    </header>
  );
}
