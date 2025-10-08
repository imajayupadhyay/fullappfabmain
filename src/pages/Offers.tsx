import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { mockOffers } from "@/lib/mockData";
import { CreateOfferDialog } from "@/components/CreateOfferDialog";
import { useMarketplace } from "@/contexts/MarketplaceContext";

export default function Offers() {
  const { provider } = useMarketplace();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [createDialogOpen, setCreateDialogOpen] = useState(false);

  const getStatusBadge = (status: string) => {
    const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
      accepted: "default",
      pending: "secondary",
      draft: "outline",
      expired: "destructive",
      rejected: "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  const marketplaceOffers = mockOffers.filter(offer => offer.marketplace === provider);
  
  const filteredOffers = marketplaceOffers.filter(offer =>
    offer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    offer.buyerAccount.includes(searchQuery) ||
    offer.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">
            {provider === "aws" ? "Private Offers" : "Multiparty Private Offers (MPO)"}
          </h1>
          <p className="text-muted-foreground mt-1">
            {provider === "aws" 
              ? "Create and track AWS Marketplace private offers" 
              : "Create and manage Azure MPO offers with channel partners"}
          </p>
        </div>
        <Button onClick={() => setCreateDialogOpen(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Offer
        </Button>
      </div>

      <CreateOfferDialog open={createDialogOpen} onOpenChange={setCreateDialogOpen} />

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>All Offers</CardTitle>
              <CardDescription>Manage your marketplace private offers</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search offers..."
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
                <TableHead>Offer ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>
                  {provider === "aws" ? "AWS Account ID" : "Customer"}
                </TableHead>
                {provider === "azure" && <TableHead>Channel Partner</TableHead>}
                <TableHead>Product</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOffers.map((offer) => (
                <TableRow key={offer.id}>
                  <TableCell className="font-medium">{offer.id}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span>{offer.name}</span>
                      {offer.isMultiparty && provider === "azure" && (
                        <Badge variant="outline" className="w-fit mt-1 text-xs">MPO</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">
                    {provider === "aws" ? offer.awsAccountId : offer.buyerAccount}
                  </TableCell>
                  {provider === "azure" && (
                    <TableCell className="text-sm">
                      {offer.channelPartner || "-"}
                    </TableCell>
                  )}
                  <TableCell className="font-mono text-sm">{offer.product}</TableCell>
                  <TableCell className="font-semibold">
                    ${(offer.value / 1000).toFixed(0)}K
                  </TableCell>
                  <TableCell>{getStatusBadge(offer.status)}</TableCell>
                  <TableCell>{offer.expiryDate}</TableCell>
                  <TableCell>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => navigate(`/offers/${offer.id}`)}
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
