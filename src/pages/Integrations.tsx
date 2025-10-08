import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle, Settings as SettingsIcon } from "lucide-react";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export default function Integrations() {
  const { provider } = useMarketplace();
  
  const integrations = [
    {
      name: "Salesforce",
      description: "CRM integration for opportunities and accounts",
      status: "connected",
      lastSync: "2 minutes ago",
      icon: "🔵",
      marketplace: "both",
    },
    {
      name: provider === "aws" ? "AWS Marketplace - Catalog API" : "Azure Marketplace - Catalog API",
      description: "List and manage products and offers",
      status: "connected",
      lastSync: "5 minutes ago",
      icon: provider === "aws" ? "🟠" : "🔷",
      marketplace: provider,
    },
    {
      name: provider === "aws" ? "AWS Marketplace - Agreement API" : "Azure Marketplace - Agreement API",
      description: "Search and describe accepted offers",
      status: "connected",
      lastSync: "3 minutes ago",
      icon: provider === "aws" ? "🟠" : "🔷",
      marketplace: provider,
    },
    {
      name: provider === "aws" ? "AWS Marketplace - Entitlement API" : "Azure Marketplace - Entitlement API",
      description: "Verify customer entitlements",
      status: "connected",
      lastSync: "1 minute ago",
      icon: provider === "aws" ? "🟠" : "🔷",
      marketplace: provider,
    },
    {
      name: provider === "aws" ? "AWS Marketplace - Metering API" : "Azure Marketplace - Metering API",
      description: provider === "aws" ? "Post usage for SaaS billing" : "Track usage and billing",
      status: "connected",
      lastSync: "Just now",
      icon: provider === "aws" ? "🟠" : "🔷",
      marketplace: provider,
    },
    {
      name: provider === "aws" ? "Microsoft CPPO" : "Microsoft Partner Center",
      description: provider === "aws" ? "Microsoft co-sell program integration" : "Azure partner program integration",
      status: provider === "aws" ? "disconnected" : "connected",
      lastSync: provider === "aws" ? "Never" : "Active",
      icon: "🔷",
      marketplace: "both",
    },
    {
      name: provider === "aws" ? "Google Cloud Marketplace" : "Azure Monitor",
      description: provider === "aws" ? "GCP marketplace integration" : "Azure monitoring and analytics",
      status: provider === "aws" ? "disconnected" : "connected",
      lastSync: provider === "aws" ? "Never" : "Active",
      icon: provider === "aws" ? "🔴" : "🔷",
      marketplace: "both",
    },
    {
      name: "Okta SSO",
      description: "Single sign-on authentication",
      status: "connected",
      lastSync: "Active",
      icon: "🟣",
      marketplace: "both",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Integrations</h1>
        <p className="text-muted-foreground mt-1">
          Manage connections to {provider === "aws" ? "AWS" : "Azure"} and external systems
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Active Connections</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {integrations.filter(i => i.status === "connected").length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              of {integrations.length} total
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">API Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">Healthy</div>
            <p className="text-xs text-muted-foreground mt-1">All systems operational</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Last Sync</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Just now</div>
            <p className="text-xs text-muted-foreground mt-1">Data is up to date</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {integrations.map((integration) => (
          <Card key={integration.name}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{integration.icon}</div>
                  <div>
                    <CardTitle className="text-lg">{integration.name}</CardTitle>
                    <CardDescription className="mt-1">
                      {integration.description}
                    </CardDescription>
                  </div>
                </div>
                {integration.status === "connected" ? (
                  <CheckCircle className="h-5 w-5 text-success" />
                ) : (
                  <XCircle className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge
                      className={
                        integration.status === "connected"
                          ? "bg-success text-success-foreground"
                          : "bg-muted text-muted-foreground"
                      }
                      variant="outline"
                    >
                      {integration.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Last sync: {integration.lastSync}
                  </p>
                </div>
                <Button
                  variant={integration.status === "connected" ? "outline" : "default"}
                  size="sm"
                >
                  {integration.status === "connected" ? (
                    <>
                      <SettingsIcon className="h-4 w-4 mr-2" />
                      Configure
                    </>
                  ) : (
                    "Connect"
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
