import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, CheckCircle, XCircle, Clock } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockEntitlements } from "@/lib/mockData";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export default function Entitlements() {
  const { provider } = useMarketplace();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const getStatusIcon = (status: string) => {
    if (status === "active") return <CheckCircle className="h-4 w-4 text-success" />;
    if (status === "expired") return <XCircle className="h-4 w-4 text-destructive" />;
    return <Clock className="h-4 w-4 text-warning" />;
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      active: "bg-success text-success-foreground",
      expired: "bg-destructive text-destructive-foreground",
      pending: "bg-warning text-warning-foreground",
    };
    return (
      <Badge className={variants[status] || ""} variant="outline">
        {status}
      </Badge>
    );
  };

  const marketplaceEntitlements = mockEntitlements.filter(ent => ent.marketplace === provider);
  
  const filteredEntitlements = marketplaceEntitlements.filter(ent =>
    ent.customerAccount.includes(searchQuery) ||
    ent.productCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ent.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeCount = marketplaceEntitlements.filter(e => e.status === "active").length;
  const expiredCount = marketplaceEntitlements.filter(e => e.status === "expired").length;
  const pendingCount = marketplaceEntitlements.filter(e => e.status === "pending").length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          {provider === "aws" ? "Entitlements" : "Subscriptions & Licenses"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {provider === "aws" 
            ? "Verify and manage customer entitlements" 
            : "Manage Azure subscriptions and license allocations"}
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-success" />
              Active {provider === "aws" ? "Entitlements" : "Subscriptions"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Currently active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-warning" />
              Pending Verification
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingCount}</div>
            <p className="text-xs text-muted-foreground mt-1">Awaiting check</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <XCircle className="h-4 w-4 text-destructive" />
              Expired
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{expiredCount}</div>
            <p className="text-xs text-muted-foreground mt-1">No longer valid</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>
                {provider === "aws" ? "All Entitlements" : "All Subscriptions"}
              </CardTitle>
              <CardDescription>
                {provider === "aws" 
                  ? "Customer product entitlements and access rights" 
                  : "Azure subscription licenses and usage allocations"}
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search entitlements..."
                  className="pl-8 w-[250px]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button>Verify All</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Customer Account</TableHead>
                <TableHead>Product Code</TableHead>
                <TableHead>Dimension</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Expiration</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredEntitlements.map((ent) => (
                <TableRow key={ent.id}>
                  <TableCell className="font-medium">{ent.id}</TableCell>
                  <TableCell className="font-mono text-sm">{ent.customerAccount}</TableCell>
                  <TableCell className="font-mono text-sm">{ent.productCode}</TableCell>
                  <TableCell>{ent.dimension}</TableCell>
                  <TableCell className="font-semibold">
                    {ent.quantity.toLocaleString()}
                  </TableCell>
                  <TableCell>{ent.expirationDate}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getStatusIcon(ent.status)}
                      {getStatusBadge(ent.status)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/entitlements/${ent.id}`)}
                    >
                      Verify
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
