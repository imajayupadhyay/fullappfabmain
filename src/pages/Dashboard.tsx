import { MetricCard } from "@/components/MetricCard";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, FileText, Users, TrendingUp, Activity, AlertCircle } from "lucide-react";
import { mockOffers, mockDeals, mockUsageEvents, mockRenewals } from "@/lib/mockData";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export default function Dashboard() {
  const { provider } = useMarketplace();
  
  const filteredOffers = mockOffers.filter(o => o.marketplace === provider);
  const filteredDeals = mockDeals.filter(d => d.marketplace === provider);
  const filteredUsageEvents = mockUsageEvents.filter(e => e.marketplace === provider);
  const filteredRenewals = mockRenewals.filter(r => r.marketplace === provider);
  
  const activeOffers = filteredOffers.filter(o => o.status === "accepted" || o.status === "pending").length;
  const totalRevenue = filteredOffers
    .filter(o => o.status === "accepted")
    .reduce((sum, o) => sum + o.value, 0);
  const activeDeals = filteredDeals.filter(d => d.stage !== "Closed Won").length;
  const usageSuccess = filteredUsageEvents.length > 0 
    ? (filteredUsageEvents.filter(e => e.status === "success").length / filteredUsageEvents.length * 100).toFixed(1)
    : "0";

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      accepted: "default",
      pending: "secondary",
      draft: "outline",
      expired: "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          {provider === "aws" ? "AWS" : "Azure"} Marketplace operations overview
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value={`$${(totalRevenue / 1000).toFixed(0)}K`}
          change="+12.3% from last month"
          icon={DollarSign}
          trend="up"
        />
        <MetricCard
          title="Active Offers"
          value={activeOffers}
          change="3 pending acceptance"
          icon={FileText}
          trend="neutral"
        />
        <MetricCard
          title="ACE Deals"
          value={activeDeals}
          change="2 closing this month"
          icon={Users}
          trend="up"
        />
        <MetricCard
          title="Usage Success"
          value={`${usageSuccess}%`}
          change="Above SLA threshold"
          icon={Activity}
          trend="up"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Private Offers</CardTitle>
            <CardDescription>Latest marketplace offers created</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredOffers.slice(0, 4).map((offer) => (
                <div key={offer.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{offer.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {offer.buyerAccount} • ${(offer.value / 1000).toFixed(0)}K
                    </p>
                  </div>
                  {getStatusBadge(offer.status)}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ACE Pipeline</CardTitle>
            <CardDescription>Active co-sell opportunities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredDeals.slice(0, 4).map((deal) => (
                <div key={deal.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{deal.accountName}</p>
                    <p className="text-xs text-muted-foreground">
                      {deal.aceStage} • ${(deal.value / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <Badge variant={deal.stage === "Closed Won" ? "default" : "secondary"}>
                    {deal.stage}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Revenue Forecast
            </CardTitle>
            <CardDescription>Projected quarterly revenue</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Q4 2024</span>
                <span className="text-lg font-bold">$1.2M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Q1 2025</span>
                <span className="text-lg font-bold text-muted-foreground">$1.5M</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Annual Run Rate</span>
                <span className="text-xl font-bold text-primary">$5.2M</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-warning" />
              At-Risk Renewals
            </CardTitle>
            <CardDescription>Expiring within 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredRenewals.filter(r => r.status === "at-risk").map((renewal) => (
                <div key={renewal.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{renewal.customerName}</p>
                    <p className="text-xs text-muted-foreground">
                      {renewal.daysUntilExpiry} days • ${(renewal.currentValue / 1000).toFixed(0)}K
                    </p>
                  </div>
                  <Badge variant="destructive">Urgent</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
