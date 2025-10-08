import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, RefreshCw, CheckCircle, XCircle, Clock, AlertCircle } from "lucide-react";
import { mockUsageEvents } from "@/lib/mockData";
import { toast } from "sonner";

export default function UsageDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const event = mockUsageEvents.find(e => e.id === id);

  if (!event) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/usage")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Usage
        </Button>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Usage event not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    if (status === "success") return <CheckCircle className="h-5 w-5 text-success" />;
    if (status === "failed") return <XCircle className="h-5 w-5 text-destructive" />;
    return <Clock className="h-5 w-5 text-warning" />;
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, string> = {
      success: "bg-success text-success-foreground",
      failed: "bg-destructive text-destructive-foreground",
      pending: "bg-warning text-warning-foreground",
    };
    return (
      <Badge className={variants[status] || ""} variant="outline">
        {status}
      </Badge>
    );
  };

  const retryEvent = () => {
    toast.success("Usage event queued for retry");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate("/usage")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Usage
        </Button>
        <div className="flex gap-2">
          {event.status === "failed" && (
            <Button onClick={retryEvent}>
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry Post
            </Button>
          )}
          <Button variant="outline">Export Details</Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(event.status)}
                  <div>
                    <CardTitle className="text-2xl">Usage Event {event.id}</CardTitle>
                    <CardDescription className="mt-2">
                      {event.productCode} • {event.dimension}
                    </CardDescription>
                  </div>
                </div>
                {getStatusBadge(event.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Event ID</p>
                  <p className="text-sm font-mono">{event.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Quantity</p>
                  <p className="text-2xl font-bold">{event.quantity.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Product Code</p>
                  <p className="text-sm font-mono">{event.productCode}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Dimension</p>
                  <p className="text-sm">{event.dimension}</p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Customer Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">AWS Account ID</span>
                    <span className="text-sm font-mono">{event.customerAccount}</span>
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
                <p className="text-sm font-medium text-muted-foreground mb-2">Timestamp Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Event Timestamp</span>
                    <span className="text-sm font-medium">
                      {new Date(event.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Posted At</span>
                    <span className="text-sm">
                      {new Date(event.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Age</span>
                    <span className="text-sm">2 hours ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Within SLA</span>
                    <span className="text-sm text-success font-medium">Yes (6h window)</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">API Details</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">API Endpoint</span>
                    <span className="text-sm font-mono">BatchMeterUsage</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Request ID</span>
                    <span className="text-sm font-mono">req-abc123xyz</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Response Code</span>
                    <span className={`text-sm font-medium ${
                      event.status === "success" ? "text-success" : 
                      event.status === "failed" ? "text-destructive" : ""
                    }`}>
                      {event.status === "success" ? "200 OK" : 
                       event.status === "failed" ? "400 Bad Request" : "Pending"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Latency</span>
                    <span className="text-sm">342ms</span>
                  </div>
                </div>
              </div>

              {event.status === "failed" && (
                <>
                  <Separator />
                  <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-destructive mb-1">Error Details</p>
                        <p className="text-sm text-muted-foreground">
                          InvalidCustomerIdentifier: The customer identifier provided does not match any active entitlement
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          Error Code: INVALID_CUSTOMER • Retry Attempt: 2/3
                        </p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Processing Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { time: new Date(event.timestamp).toLocaleString(), event: "Event Generated", status: "completed" },
                  { time: new Date(event.timestamp).toLocaleString(), event: "Queued for Posting", status: "completed" },
                  { time: new Date(event.timestamp).toLocaleString(), event: "Sent to AWS Metering API", status: event.status !== "pending" ? "completed" : "current" },
                  { 
                    time: event.status === "success" ? new Date(event.timestamp).toLocaleString() : "-", 
                    event: event.status === "success" ? "Successfully Posted" : "Awaiting Response", 
                    status: event.status === "success" ? "completed" : event.status === "failed" ? "failed" : "pending"
                  },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`h-2 w-2 rounded-full mt-2 ${
                      item.status === "completed" ? "bg-success" : 
                      item.status === "current" ? "bg-primary" :
                      item.status === "failed" ? "bg-destructive" : "bg-muted"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.event}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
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
              {event.status === "failed" && (
                <Button className="w-full" onClick={retryEvent}>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Retry Post
                </Button>
              )}
              <Button className="w-full" variant="outline">
                View Raw Payload
              </Button>
              <Button className="w-full" variant="outline">
                View API Logs
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Related Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Entitlement</span>
                <Button 
                  variant="link" 
                  className="h-auto p-0" 
                  onClick={() => navigate("/entitlements/ENT-001")}
                >
                  ENT-001
                </Button>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Product</span>
                <span className="text-sm font-mono">{event.productCode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Customer Events</span>
                <Button variant="link" className="h-auto p-0">
                  View All (47)
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Today's Total</span>
                <span className="font-semibold">12,450</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">This Month</span>
                <span className="font-semibold">342,890</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Success Rate</span>
                <span className="font-semibold text-success">98.7%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Avg Latency</span>
                <span className="font-semibold">289ms</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
