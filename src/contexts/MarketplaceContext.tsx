import { createContext, useContext, useState, ReactNode } from "react";

export type MarketplaceProvider = "aws" | "azure";

interface MarketplaceContextType {
  provider: MarketplaceProvider;
  setProvider: (provider: MarketplaceProvider) => void;
}

const MarketplaceContext = createContext<MarketplaceContextType | undefined>(undefined);

export function MarketplaceProvider({ children }: { children: ReactNode }) {
  const [provider, setProvider] = useState<MarketplaceProvider>("aws");

  return (
    <MarketplaceContext.Provider value={{ provider, setProvider }}>
      {children}
    </MarketplaceContext.Provider>
  );
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (context === undefined) {
    throw new Error("useMarketplace must be used within a MarketplaceProvider");
  }
  return context;
}
