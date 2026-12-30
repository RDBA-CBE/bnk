"use client";

import {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export const markets = [
  { id: "india", label: "India", icon: "/bkn/flag/india.svg" },
  { id: "asia", label: "Asia", icon: "/bkn/flag/asia.svg" },
  { id: "gcc", label: "GCC", icon: "/bkn/flag/GCC.svg" },
] as const;

export type MarketId = (typeof markets)[number]["id"];

const productsByMarket: Record<MarketId, ReadonlySet<string>> = {
  india: new Set([
    "long-grain-parboiled",
    "indian-long-grain-basmati",
    "sona-masoori-gulf",
    "sona-masoori-parboiled-gulf",
    "sona-masoori",
    "jeerakasala",
    "vadi-matta",
    "palakkadan-matta",
    "white-ponni-boiled",
    "idly-dosa",
    "sona-masoori-raw",
    "us-style-parboiled",
    "long-grain-raw",
    "swarna-raw",
  ]),
  asia: new Set([
    "long-grain-parboiled",
    "indian-long-grain-basmati",
    "sona-masoori",
    "jeerakasala",
    "vadi-matta",
    "palakkadan-matta",
    "white-ponni-boiled",
    "idly-dosa",
    "sona-masoori-raw",
    "us-style-parboiled",
    "long-grain-raw",
    "swarna-raw",
  ]),
  gcc: new Set([
    "long-grain-parboiled",
    "indian-long-grain-basmati",
    "sona-masoori-gulf",
    "sona-masoori-parboiled-gulf",
    "jeerakasala",
    "vadi-matta",
    "palakkadan-matta",
    "white-ponni-boiled",
    "idly-dosa",
    "sona-masoori-raw",
    "us-style-parboiled",
    "long-grain-raw",
    "swarna-raw",
  ]),
};

const STORAGE_KEY = "bnk-market";
const marketListeners = new Set<() => void>();

type MarketContextValue = {
  market: MarketId;
  setMarket: (market: MarketId) => void;
};

const MarketContext = createContext<MarketContextValue | null>(null);

function isMarketId(value: string | null): value is MarketId {
  return markets.some((market) => market.id === value);
}

function getMarketSnapshot(): MarketId {
  const storedMarket = window.localStorage.getItem(STORAGE_KEY);
  return isMarketId(storedMarket) ? storedMarket : "india";
}

function getServerMarketSnapshot(): MarketId {
  return "india";
}

function subscribeToMarket(listener: () => void) {
  marketListeners.add(listener);
  window.addEventListener("storage", listener);

  return () => {
    marketListeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

function updateMarket(market: MarketId) {
  window.localStorage.setItem(STORAGE_KEY, market);
  marketListeners.forEach((listener) => listener());
}

export function filterProductsByMarket<T extends { id: string }>(
  market: MarketId,
  products: readonly T[],
) {
  const availableIds = productsByMarket[market];
  return products.filter((product) => availableIds.has(product.id));
}

export function MarketProvider({ children }: { children: ReactNode }) {
  const market = useSyncExternalStore(
    subscribeToMarket,
    getMarketSnapshot,
    getServerMarketSnapshot,
  );

  const value = useMemo(
    () => ({ market, setMarket: updateMarket }),
    [market],
  );

  return (
    <MarketContext.Provider value={value}>{children}</MarketContext.Provider>
  );
}

export function useMarket() {
  const context = useContext(MarketContext);
  if (!context) {
    throw new Error("useMarket must be used within a MarketProvider");
  }
  return context;
}
