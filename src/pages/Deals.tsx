import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockDeals } from "@/lib/mockData";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export default function Deals() {
  const { provider } = useMarketplace();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const getAceStadgeBadge = (stage: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      "Co-sell Accepted": "default",
      "In Progress": "secondary",
      "Submitted": "outline",
      "Closed Won": "default",
    };
    return <Badge variant={variants[stage] || "secondary"}>{stage}</Badge>;
  };

  const getMarketplaceStatusBadge = (status: string) => {
    const colorMap: Record<string, string> = {
      "Offer Created": "bg-success text-success-foreground",
      "Pending": "bg-warning text-warning-foreground",
      "Not Started": "bg-muted text-muted-foreground",
      "Completed": "bg-primary text-primary-foreground",
    };
    return (
      <Badge className={colorMap[status] || ""} variant="outline">
        {status}
      </Badge>
    );
  };

  const marketplaceDeals = mockDeals.filter(deal => deal.marketplace === provider);
  
  const filteredDeals = marketplaceDeals.filter(deal =>
    deal.opportunityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    deal.accountName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    deal.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          {provider === "aws" ? "ACE Deals" : "Co-sell Opportunities"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {provider === "aws" 
            ? "AWS Co-sell pipeline and opportunity management" 
            : "Azure Co-sell pipeline and Partner Center referrals"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1.52M</div>
            <p className="text-xs text-muted-foreground mt-1">Across {mockDeals.length} deals</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">
              {provider === "aws" ? "Co-sell Accepted" : "Co-sell Submitted"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {marketplaceDeals.filter(d => 
                provider === "aws" 
                  ? d.aceStage === "Co-sell Accepted" 
                  : d.aceStage === "Co-sell Submitted"
              ).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Active with {provider === "aws" ? "AWS" : "Microsoft"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Marketplace Routed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {marketplaceDeals.filter(d => 
                d.procurementMethod === `${provider === "aws" ? "AWS" : "Azure"} Marketplace`
              ).length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Via marketplace</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Deal Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ${(mockDeals.reduce((sum, d) => sum + d.value, 0) / mockDeals.length / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground mt-1">Per opportunity</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All {provider === "aws" ? "ACE Deals" : "Co-sell Opportunities"}</CardTitle>
              <CardDescription>
                {provider === "aws" 
                  ? "ACE co-sell opportunities and status" 
                  : "Partner Center co-sell referrals and status"}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search deals..."
                  className="pl-8 w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{provider === "aws" ? "Deal ID" : "Referral ID"}</TableHead>
                <TableHead>Opportunity</TableHead>
                <TableHead>Account</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Stage</TableHead>
                <TableHead>{provider === "aws" ? "ACE Stage" : "Co-sell Stage"}</TableHead>
                <TableHead>Marketplace Status</TableHead>
                <TableHead>Close Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDeals.map((deal) => (
                <TableRow key={deal.id}>
                  <TableCell className="font-medium">{deal.id}</TableCell>
                  <TableCell className="max-w-[250px]">{deal.opportunityName}</TableCell>
                  <TableCell>{deal.accountName}</TableCell>
                  <TableCell className="font-semibold">
                    ${(deal.value / 1000).toFixed(0)}K
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{deal.stage}</Badge>
                  </TableCell>
                  <TableCell>{getAceStadgeBadge(deal.aceStage)}</TableCell>
                  <TableCell>{getMarketplaceStatusBadge(deal.marketplaceStatus)}</TableCell>
                  <TableCell>{deal.closeDate}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/deals/${deal.id}`)}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
