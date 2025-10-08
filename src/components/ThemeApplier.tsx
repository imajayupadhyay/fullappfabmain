import { useEffect } from "react";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export function ThemeApplier() {
  const { provider } = useMarketplace();

  useEffect(() => {
    const root = document.documentElement;
    
    // Remove existing theme classes
    root.classList.remove("aws-theme", "azure-theme");
    
    // Add the new theme class
    root.classList.add(`${provider}-theme`);
  }, [provider]);

  return null;
}
