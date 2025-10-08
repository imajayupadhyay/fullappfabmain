import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Edit, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { useMarketplace } from "@/contexts/MarketplaceContext";

interface Product {
  code: string;
  name: string;
  description: string;
  visibility: "public" | "private" | "limited";
  status: "active" | "inactive";
  categories: string[];
  dimensions: Array<{ name: string; unit: string; description?: string }>;
  regions: string[];
  marketplace: "aws" | "azure";
}

const mockProducts: Product[] = [
  {
    code: "prod-abc123",
    name: "Enterprise SaaS Platform",
    description: "Full-featured enterprise platform with advanced analytics",
    visibility: "public",
    status: "active",
    categories: ["SaaS", "Analytics"],
    dimensions: [
      { name: "Users", unit: "seats", description: "Active user seats" },
      { name: "Storage", unit: "GB", description: "Data storage capacity" },
      { name: "API Calls", unit: "calls/month", description: "Monthly API call limit" },
    ],
    regions: ["us-east-1", "us-west-2", "eu-west-1"],
    marketplace: "aws",
  },
  {
    code: "prod-xyz789",
    name: "Professional Analytics Suite",
    description: "Advanced analytics and reporting tools",
    visibility: "public",
    status: "active",
    categories: ["Analytics", "Business Intelligence"],
    dimensions: [
      { name: "Users", unit: "seats" },
      { name: "Data Points", unit: "millions/month" },
    ],
    regions: ["us-east-1", "eu-west-1"],
    marketplace: "aws",
  },
  {
    code: "prod-def456",
    name: "Starter Package",
    description: "Entry-level package for small teams",
    visibility: "limited",
    status: "active",
    categories: ["SaaS"],
    dimensions: [
      { name: "Users", unit: "seats" },
      { name: "Storage", unit: "GB" },
    ],
    regions: ["us-east-1"],
    marketplace: "aws",
  },
  {
    code: "azure-prod-001",
    name: "Azure Enterprise Platform",
    description: "Enterprise-grade Azure marketplace solution",
    visibility: "public",
    status: "active",
    categories: ["SaaS", "Cloud"],
    dimensions: [
      { name: "Users", unit: "seats", description: "Active user licenses" },
      { name: "Storage", unit: "GB", description: "Azure storage capacity" },
      { name: "Compute Units", unit: "hours", description: "Compute hours" },
    ],
    regions: ["East US", "West Europe", "Southeast Asia"],
    marketplace: "azure",
  },
  {
    code: "azure-prod-002",
    name: "Azure Professional Suite",
    description: "Professional tools for Azure marketplace",
    visibility: "public",
    status: "active",
    categories: ["Business Intelligence", "Analytics"],
    dimensions: [
      { name: "Users", unit: "seats" },
      { name: "API Calls", unit: "calls/month" },
    ],
    regions: ["East US", "West Europe"],
    marketplace: "azure",
  },
];

export default function Products() {
  const { provider } = useMarketplace();
  const marketplaceProducts = mockProducts.filter(p => p.marketplace === provider);
  const [products] = useState<Product[]>(marketplaceProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const getVisibilityBadge = (visibility: string) => {
    const variants: Record<string, "default" | "secondary" | "outline"> = {
      public: "default",
      private: "secondary",
      limited: "outline",
    };
    return <Badge variant={variants[visibility] || "default"}>{visibility}</Badge>;
  };

  const getStatusBadge = (status: string) => {
    return (
      <Badge
        className={status === "active" ? "bg-success text-success-foreground" : ""}
        variant={status === "active" ? "outline" : "secondary"}
      >
        {status}
      </Badge>
    );
  };

  const handleCreateProduct = () => {
    toast.success("Product created successfully");
  };

  const handleUpdateProduct = () => {
    toast.success("Product metadata updated");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground mt-1">
            Manage {provider === "aws" ? "AWS" : "Azure"} Marketplace product catalog and metadata
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Product
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create New Product</DialogTitle>
              <DialogDescription>
                Define product metadata for AWS Marketplace listing
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="product-name">Product Name</Label>
                <Input id="product-name" placeholder="Enterprise SaaS Platform" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="product-code">Product Code</Label>
                <Input id="product-code" placeholder="prod-abc123" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  placeholder="Full-featured enterprise platform..."
                  rows={3}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="visibility">Visibility</Label>
                <Select defaultValue="public">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public</SelectItem>
                    <SelectItem value="private">Private</SelectItem>
                    <SelectItem value="limited">Limited</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label>Categories</Label>
                <Input placeholder="SaaS, Analytics (comma-separated)" />
              </div>
              <div className="grid gap-2">
                <Label>Regions</Label>
                <Input placeholder="us-east-1, us-west-2 (comma-separated)" />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline">Save as Draft</Button>
              <Button onClick={handleCreateProduct}>Create Product</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{products.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active listings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Public Listings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {products.filter((p) => p.visibility === "public").length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Discoverable</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Private Offers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">47</div>
            <p className="text-xs text-muted-foreground mt-1">This quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Avg Deal Size</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$89K</div>
            <p className="text-xs text-muted-foreground mt-1">Per offer</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <Card key={product.code}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg">{product.name}</CardTitle>
                  <CardDescription className="mt-2 font-mono text-xs">
                    {product.code}
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  {getVisibilityBadge(product.visibility)}
                  {getStatusBadge(product.status)}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{product.description}</p>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Categories:</span>
                  <div className="flex gap-1">
                    {product.categories.map((cat) => (
                      <Badge key={cat} variant="outline" className="text-xs">
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Dimensions:</span>
                  <span className="text-xs">{product.dimensions.length} configured</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-muted-foreground">Regions:</span>
                  <span className="text-xs">{product.regions.length} enabled</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={() => setSelectedProduct(product)}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Edit
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Edit Product Metadata</DialogTitle>
                      <DialogDescription>{product.name}</DialogDescription>
                    </DialogHeader>
                    <Tabs defaultValue="general" className="mt-4">
                      <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="general">General</TabsTrigger>
                        <TabsTrigger value="dimensions">Dimensions</TabsTrigger>
                        <TabsTrigger value="advanced">Advanced</TabsTrigger>
                      </TabsList>
                      <TabsContent value="general" className="space-y-4 mt-4">
                        <div className="grid gap-2">
                          <Label>Product Name</Label>
                          <Input defaultValue={product.name} />
                        </div>
                        <div className="grid gap-2">
                          <Label>Description</Label>
                          <Textarea defaultValue={product.description} rows={3} />
                        </div>
                        <div className="grid gap-2">
                          <Label>Visibility</Label>
                          <Select defaultValue={product.visibility}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="public">
                                <div className="flex items-center gap-2">
                                  <Eye className="h-4 w-4" />
                                  Public
                                </div>
                              </SelectItem>
                              <SelectItem value="private">
                                <div className="flex items-center gap-2">
                                  <EyeOff className="h-4 w-4" />
                                  Private
                                </div>
                              </SelectItem>
                              <SelectItem value="limited">Limited</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid gap-2">
                          <Label>Categories</Label>
                          <Input defaultValue={product.categories.join(", ")} />
                        </div>
                      </TabsContent>
                      <TabsContent value="dimensions" className="space-y-4 mt-4">
                        <div className="space-y-3">
                          {product.dimensions.map((dim, idx) => (
                            <Card key={idx}>
                              <CardContent className="pt-4">
                                <div className="grid gap-3">
                                  <div className="grid gap-2">
                                    <Label>Dimension Name</Label>
                                    <Input defaultValue={dim.name} />
                                  </div>
                                  <div className="grid gap-2">
                                    <Label>Unit</Label>
                                    <Input defaultValue={dim.unit} />
                                  </div>
                                  <div className="grid gap-2">
                                    <Label>Description</Label>
                                    <Input defaultValue={dim.description} />
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                          <Button variant="outline" className="w-full">
                            <Plus className="h-4 w-4 mr-2" />
                            Add Dimension
                          </Button>
                        </div>
                      </TabsContent>
                      <TabsContent value="advanced" className="space-y-4 mt-4">
                        <div className="grid gap-2">
                          <Label>Regions</Label>
                          <Input defaultValue={product.regions.join(", ")} />
                        </div>
                        <div className="grid gap-2">
                          <Label>Entity ID</Label>
                          <Input defaultValue={`entity-${product.code}`} disabled />
                        </div>
                        <div className="grid gap-2">
                          <Label>Product Code (Read-only)</Label>
                          <Input defaultValue={product.code} disabled />
                        </div>
                      </TabsContent>
                    </Tabs>
                    <DialogFooter className="mt-4">
                      <Button variant="outline">Cancel</Button>
                      <Button onClick={handleUpdateProduct}>Save Changes</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" size="sm" className="flex-1">
                  View Offers
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
