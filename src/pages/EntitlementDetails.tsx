import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, RefreshCw, CheckCircle, XCircle, Clock } from "lucide-react";
import { mockEntitlements } from "@/lib/mockData";
import { toast } from "sonner";

export default function EntitlementDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const entitlement = mockEntitlements.find(e => e.id === id);

  if (!entitlement) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/entitlements")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Entitlements
        </Button>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Entitlement not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    if (status === "active") return <CheckCircle className="h-5 w-5 text-success" />;
    if (status === "expired") return <XCircle className="h-5 w-5 text-destructive" />;
    return <Clock className="h-5 w-5 text-warning" />;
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

  const verifyEntitlement = () => {
    toast.success("Entitlement verified successfully");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate("/entitlements")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Entitlements
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={verifyEntitlement}>
            <RefreshCw className="h-4 w-4 mr-2" />
            Verify Entitlement
          </Button>
          {entitlement.status === "expired" && (
            <Button>Renew Entitlement</Button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(entitlement.status)}
                  <div>
                    <CardTitle className="text-2xl">Entitlement {entitlement.id}</CardTitle>
                    <CardDescription className="mt-2">
                      {entitlement.productCode} • {entitlement.dimension}
                    </CardDescription>
                  </div>
                </div>
                {getStatusBadge(entitlement.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Entitlement ID</p>
                  <p className="text-sm font-mono">{entitlement.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Quantity</p>
                  <p className="text-2xl font-bold">{entitlement.quantity.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Product Code</p>
                  <p className="text-sm font-mono">{entitlement.productCode}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Dimension</p>
                  <p className="text-sm">{entitlement.dimension}</p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Customer Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">AWS Account ID</span>
                    <span className="text-sm font-mono">{entitlement.customerAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Account Type</span>
                    <span className="text-sm">Standard</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Customer Name</span>
                    <span className="text-sm">Global Retail Corp</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Region</span>
                    <span className="text-sm">us-east-1</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Validity Period</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Status</span>
                    {getStatusBadge(entitlement.status)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Expiration Date</span>
                    <span className="text-sm font-medium">{entitlement.expirationDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Days Remaining</span>
                    <span className={`text-sm font-medium ${
                      entitlement.status === "expired" ? "text-destructive" : "text-success"
                    }`}>
                      {entitlement.status === "expired" ? "Expired" : "93 days"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Auto-Renewal</span>
                    <span className="text-sm">Enabled</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Usage Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Current Usage</span>
                    <span className="text-sm font-medium">
                      {(entitlement.quantity * 0.9).toLocaleString()} / {entitlement.quantity.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Utilization Rate</span>
                    <span className="text-sm font-medium">90%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 mt-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "90%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Verification History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: "2024-09-29 14:30", result: "Success", latency: "245ms" },
                  { date: "2024-09-28 09:15", result: "Success", latency: "189ms" },
                  { date: "2024-09-27 16:45", result: "Success", latency: "312ms" },
                  { date: "2024-09-26 11:20", result: "Success", latency: "203ms" },
                ].map((check, idx) => (
                  <div key={idx} className="flex items-center justify-between border-b pb-2 last:border-0">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-success" />
                      <div>
                        <p className="text-sm font-medium">{check.result}</p>
                        <p className="text-xs text-muted-foreground">{check.date}</p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">{check.latency}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" onClick={verifyEntitlement}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Verify Now
              </Button>
              <Button className="w-full" variant="outline">
                View Usage Logs
              </Button>
              <Button className="w-full" variant="outline">
                Export Details
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Related Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Private Offer</span>
                <Button 
                  variant="link" 
                  className="h-auto p-0" 
                  onClick={() => navigate("/offers/OFF-2024-001")}
                >
                  OFF-2024-001
                </Button>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Usage Events</span>
                <Button variant="link" className="h-auto p-0" onClick={() => navigate("/usage")}>
                  View (15)
                </Button>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Renewal</span>
                <Button variant="link" className="h-auto p-0" onClick={() => navigate("/renewals")}>
                  REN-001
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Metrics</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Check Latency</span>
                <span className="font-semibold">237ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Success Rate</span>
                <span className="font-semibold text-success">100%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Checks</span>
                <span className="font-semibold">1,247</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Check</span>
                <span className="font-semibold">2 min ago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
