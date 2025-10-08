import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, AlertCircle, CheckCircle, Clock } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockRenewals } from "@/lib/mockData";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export default function Renewals() {
  const { provider } = useMarketplace();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <CheckCircle className="h-4 w-4 text-success" />;
    if (status === "at-risk") return <AlertCircle className="h-4 w-4 text-destructive" />;
    return <Clock className="h-4 w-4 text-warning" />;
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      upcoming: "bg-warning text-warning-foreground",
      "at-risk": "bg-destructive text-destructive-foreground",
      completed: "bg-success text-success-foreground",
    };
    return (
      <Badge className={variants[status] || ""} variant="outline">
        {status}
      </Badge>
    );
  };

  const marketplaceRenewals = mockRenewals.filter(renewal => renewal.marketplace === provider);
  
  const filteredRenewals = marketplaceRenewals.filter(renewal =>
    renewal.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    renewal.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    renewal.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const upcomingCount = marketplaceRenewals.filter(r => r.status === "upcoming").length;
  const atRiskCount = marketplaceRenewals.filter(r => r.status === "at-risk").length;
  const totalValue = marketplaceRenewals
    .filter(r => r.status !== "completed")
    .reduce((sum, r) => sum + r.currentValue, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Renewals</h1>
        <p className="text-muted-foreground mt-1">
          Manage upcoming contract renewals and expansions
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total at Risk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">
              ${(totalValue / 1000).toFixed(0)}K
            </div>
            <p className="text-xs text-muted-foreground mt-1">Renewal value</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              Upcoming
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Within 90 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-destructive" />
              At Risk
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{atRiskCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Within 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Win Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground mt-1">Historical renewal rate</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Renewal Pipeline</CardTitle>
              <CardDescription>Contracts approaching expiration</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search renewals..."
                  className="pl-8 w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button>Create Renewal Offer</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Renewal ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Current Value</TableHead>
                <TableHead>Days Until Expiry</TableHead>
                <TableHead>Expiration Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRenewals.map((renewal) => (
                <TableRow key={renewal.id}>
                  <TableCell className="font-medium">{renewal.id}</TableCell>
                  <TableCell>{renewal.customerName}</TableCell>
                  <TableCell className="max-w-[200px]">{renewal.productName}</TableCell>
                  <TableCell className="font-semibold">
                    ${(renewal.currentValue / 1000).toFixed(0)}K
                  </TableCell>
                  <TableCell>
                    <span className={renewal.daysUntilExpiry <= 30 ? "text-destructive font-semibold" : ""}>
                      {renewal.daysUntilExpiry} days
                    </span>
                  </TableCell>
                  <TableCell>{renewal.expirationDate}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(renewal.status)}
                      {getStatusBadge(renewal.status)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/renewals/${renewal.id}`)}
                    >
                      Renew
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
