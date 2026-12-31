import { useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import AccessibilityWidget from "@/components/AccessibilityWidget";

const links = [
  ["home", "/"],
  ["work", "/#work"],
  ["projects", "/projects"],
  ["events", "/#featured-events"],
  ["writing", "/content"],
  ["podcasts", "/content#podcasts"],
  ["life", "/diary"],
  ["about", "/about"],
];

export default function HomeHeader() {
  const { hash } = useLocation();
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));

  return (
    <header className="home-header">
      <nav aria-label="Main">
        {links.map(([label, path]) => (
          <Link key={path} to={path} aria-current={path === "/" + hash ? "location" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex items-center">
        <AccessibilityWidget />
        <button
          className="p-2"
          aria-label={dark ? "Use light theme" : "Use dark theme"}
          onClick={() => {
            document.documentElement.classList.toggle("dark", !dark);
            setDark(!dark);
          }}
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
        </button>
      </div>
    </header>
  );
}
