import { useMarketplace } from "@/contexts/MarketplaceContext";
import { Button } from "@/components/ui/button";
import { Cloud } from "lucide-react";

export function MarketplaceSwitcher() {
  const { provider, setProvider } = useMarketplace();

  return (
    <div className="flex items-center gap-2 border rounded-lg p-1 bg-muted/30">
      <Button
        variant={provider === "aws" ? "default" : "ghost"}
        size="sm"
        onClick={() => setProvider("aws")}
        className="gap-2"
      >
        <Cloud className="h-4 w-4" />
        AWS
      </Button>
      <Button
        variant={provider === "azure" ? "default" : "ghost"}
        size="sm"
        onClick={() => setProvider("azure")}
        className="gap-2"
      >
        <Cloud className="h-4 w-4" />
        Azure
      </Button>
    </div>
  );
}
