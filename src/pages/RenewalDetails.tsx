import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, FileText, Send, AlertCircle, Clock, CheckCircle } from "lucide-react";
import { mockRenewals } from "@/lib/mockData";
import { toast } from "sonner";

export default function RenewalDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const renewal = mockRenewals.find(r => r.id === id);

  if (!renewal) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/renewals")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Renewals
        </Button>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Renewal not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusIcon = (status: string) => {
    if (status === "completed") return <CheckCircle className="h-5 w-5 text-success" />;
    if (status === "at-risk") return <AlertCircle className="h-5 w-5 text-destructive" />;
    return <Clock className="h-5 w-5 text-warning" />;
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

  const createRenewalOffer = () => {
    toast.success("Renewal offer created successfully");
    navigate("/offers");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate("/renewals")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Renewals
        </Button>
        <div className="flex gap-2">
          <Button variant="outline">
            <Send className="h-4 w-4 mr-2" />
            Contact Customer
          </Button>
          <Button onClick={createRenewalOffer}>
            <FileText className="h-4 w-4 mr-2" />
            Create Renewal Offer
          </Button>
        </div>
      </div>

      {renewal.status === "at-risk" && (
        <Card className="border-destructive bg-destructive/5">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
              <div>
                <p className="font-semibold text-destructive mb-1">Action Required: Renewal at Risk</p>
                <p className="text-sm text-muted-foreground">
                  This contract expires in {renewal.daysUntilExpiry} days. Contact the customer immediately to discuss renewal terms.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  {getStatusIcon(renewal.status)}
                  <div>
                    <CardTitle className="text-2xl">{renewal.customerName}</CardTitle>
                    <CardDescription className="mt-2">
                      {renewal.productName}
                    </CardDescription>
                  </div>
                </div>
                {getStatusBadge(renewal.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Renewal ID</p>
                  <p className="text-sm font-mono">{renewal.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Current Value</p>
                  <p className="text-2xl font-bold">${renewal.currentValue.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Expiration Date</p>
                  <p className="text-sm font-medium">{renewal.expirationDate}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Days Until Expiry</p>
                  <p className={`text-2xl font-bold ${
                    renewal.daysUntilExpiry <= 30 ? "text-destructive" : "text-success"
                  }`}>
                    {renewal.daysUntilExpiry}
                  </p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Account Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Customer Name</span>
                    <span className="text-sm font-medium">{renewal.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">AWS Account ID</span>
                    <span className="text-sm font-mono">123456789012</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Industry</span>
                    <span className="text-sm">Technology</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Customer Since</span>
                    <span className="text-sm">January 2023</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Current Contract</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Product</span>
                    <span className="text-sm font-medium">{renewal.productName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Contract Type</span>
                    <span className="text-sm">Annual Subscription</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Payment Terms</span>
                    <span className="text-sm">Annual Prepay</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Current ARR</span>
                    <span className="text-sm font-semibold">${renewal.currentValue.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Renewal Opportunity</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Recommended Action</span>
                    <Badge variant="outline">Renewal + Expansion</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Upsell Potential</span>
                    <span className="text-sm font-semibold text-success">+35%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Projected Value</span>
                    <span className="text-sm font-semibold">
                      ${(renewal.currentValue * 1.35).toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Win Probability</span>
                    <span className="text-sm font-semibold">85%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Engagement History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { date: "2024-09-25", type: "Email", subject: "Renewal Discussion Request", status: "Sent" },
                  { date: "2024-09-20", type: "Meeting", subject: "Quarterly Business Review", status: "Completed" },
                  { date: "2024-09-15", type: "Call", subject: "Product Usage Check-in", status: "Completed" },
                  { date: "2024-09-01", type: "Email", subject: "New Feature Announcement", status: "Opened" },
                ].map((activity, idx) => (
                  <div key={idx} className="flex items-start justify-between border-b pb-2 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{activity.subject}</p>
                      <p className="text-xs text-muted-foreground">{activity.type} • {activity.date}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">{activity.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Usage Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Product Adoption</span>
                    <span className="text-sm font-medium">High (92%)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: "92%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Feature Utilization</span>
                    <span className="text-sm font-medium">Medium (67%)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-warning h-2 rounded-full" style={{ width: "67%" }} />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm">Support Tickets</span>
                    <span className="text-sm font-medium">Low (3 this quarter)</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-2 rounded-full" style={{ width: "20%" }} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Next Steps</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Schedule Renewal Call</p>
                <p className="text-xs text-muted-foreground">Priority: High</p>
                <Button size="sm" className="w-full mt-2">Schedule Now</Button>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Prepare Renewal Quote</p>
                <p className="text-xs text-muted-foreground">Include upsell options</p>
                <Button size="sm" className="w-full mt-2" variant="outline" onClick={createRenewalOffer}>
                  Create Quote
                </Button>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Review Usage Data</p>
                <p className="text-xs text-muted-foreground">Show value delivered</p>
                <Button size="sm" className="w-full mt-2" variant="outline">
                  View Report
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Account Team</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">John Doe</p>
                  <p className="text-xs text-muted-foreground">Account Executive</p>
                </div>
                <Button variant="ghost" size="sm">Contact</Button>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Jane Smith</p>
                  <p className="text-xs text-muted-foreground">Customer Success</p>
                </div>
                <Button variant="ghost" size="sm">Contact</Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Health Score</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-center">
                <div className="text-4xl font-bold text-success mb-2">87</div>
                <p className="text-sm text-muted-foreground">Healthy Account</p>
              </div>
              <Separator />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Usage Trend</span>
                  <span className="text-success font-medium">↑ Growing</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Support Satisfaction</span>
                  <span className="font-medium">4.8/5.0</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment History</span>
                  <span className="text-success font-medium">Excellent</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
