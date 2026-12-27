import { useEffect, useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { ONE_UPS, useOneUps } from "../lib/oneUps";
import { Buddy, PixelArrow } from "./Buddy";

function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation();
  const main = useRef<HTMLElement>(null);
  const lastPath = useRef(pathname);
  useEffect(() => {
    const changedPage = lastPath.current !== pathname;
    lastPath.current = pathname;
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
      // Moves screen readers and keyboard users to the new page.
      if (changedPage) main.current?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key]);
  return main;
}

export function Layout() {
  const main = useScrollOnNavigate();
  const { found, find } = useOneUps();
  const all = found.length === ONE_UPS.length;

  return (
    <>
      <a href="#main" className="key key-sun fixed left-4 top-3 z-50 -translate-y-24 focus:translate-y-0">Skip to content</a>
      <header className="sticky top-0 z-40 bg-night">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" className="flex min-h-11 items-center gap-2 font-display text-lg leading-none">
            <Buddy className="h-9 w-7" />
            <span className="max-[420px]:sr-only">1up<span className="max-sm:sr-only"> Engineering</span></span>
          </Link>
          <nav aria-label="Main" className="flex items-center gap-3 text-sm font-semibold min-[360px]:gap-4 sm:gap-7 sm:text-base">
            <Link to="/#projects" className="flex min-h-11 items-center hover:text-sun">Projects</Link>
            <Link to="/#about" className="flex min-h-11 items-center hover:text-sun">About</Link>
            <Link to="/#contact" className="flex min-h-11 items-center hover:text-sun">Contact</Link>
            <span className="flex items-center gap-1.5 tabular-nums text-sun" role="status">
              <PixelArrow className="size-3.5" />
              <span aria-hidden="true">{found.length}/{ONE_UPS.length}</span>
              <span className="sr-only">{found.length} of {ONE_UPS.length} hidden 1ups found</span>
            </span>
          </nav>
        </div>
      </header>

      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <Outlet />
      </main>

      <footer className="bg-deep">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-haze sm:px-8">
          <p>{all ? "All three 1ups found. You check the details, and so do I." : `© ${new Date().getFullYear()} 1up Engineering, Kansas City`}</p>
          <button
            type="button"
            onClick={(e) => find("footer", e.currentTarget)}
            aria-label="Hidden 1up"
            className={`grid size-11 place-items-center transition-colors ${found.includes("footer") ? "text-sun" : "text-ridge hover:text-sun"}`}
          >
            <PixelArrow className="size-4" />
          </button>
        </div>
      </footer>
    </>
  );
}
