import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { burst } from "./burst";

export const ONE_UPS = ["hero", "about", "footer"] as const;
export type OneUpId = (typeof ONE_UPS)[number];

const STORAGE_KEY = "one-ups";

function load(): OneUpId[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? ONE_UPS.filter((id) => saved.includes(id)) : [];
  } catch {
    return [];
  }
}

type Value = { found: OneUpId[]; find: (id: OneUpId, from: Element) => void };
const OneUpContext = createContext<Value | null>(null);

export function OneUpProvider({ children }: { children: ReactNode }) {
  const [found, setFound] = useState(load);

  const find = useCallback(
    (id: OneUpId, from: Element) => {
      void burst(from);
      if (found.includes(id)) return;
      const next = [...found, id];
      setFound(next);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Private browsing: the count just won't survive a reload.
      }
    },
    [found],
  );

  return <OneUpContext value={{ found, find }}>{children}</OneUpContext>;
}

export function useOneUps() {
  const value = useContext(OneUpContext);
  if (!value) throw new Error("useOneUps needs OneUpProvider");
  return value;
}
