import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Edit, FileText, ExternalLink } from "lucide-react";
import { mockDeals } from "@/lib/mockData";

export default function DealDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const deal = mockDeals.find(d => d.id === id);

  if (!deal) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/deals")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Deals
        </Button>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Deal not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getAceStageBadge = (stage: string) => {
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate("/deals")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Deals
        </Button>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Deal
          </Button>
          <Button>
            <FileText className="h-4 w-4 mr-2" />
            Create Private Offer
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{deal.opportunityName}</CardTitle>
                  <CardDescription className="mt-2">
                    {deal.accountName} • Close Date: {deal.closeDate}
                  </CardDescription>
                </div>
                {getAceStageBadge(deal.aceStage)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Deal ID</p>
                  <p className="text-sm font-mono">{deal.id}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Opportunity Value</p>
                  <p className="text-2xl font-bold">${deal.value.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Sales Stage</p>
                  <Badge variant="outline">{deal.stage}</Badge>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Procurement Method</p>
                  <p className="text-sm">{deal.procurementMethod}</p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Account Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Account Name</span>
                    <span className="text-sm font-medium">{deal.accountName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Industry</span>
                    <span className="text-sm">Technology</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Account Type</span>
                    <span className="text-sm">Enterprise</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Territory</span>
                    <span className="text-sm">North America</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Co-sell Details</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">ACE Stage</span>
                    {getAceStageBadge(deal.aceStage)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">AWS Partner Manager</span>
                    <span className="text-sm">Sarah Johnson</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Marketplace Status</span>
                    {getMarketplaceStatusBadge(deal.marketplaceStatus)}
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Co-sell Type</span>
                    <span className="text-sm">Standard Co-sell</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Deal Stage History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: "2024-01-10", stage: "Discovery/Qualification", status: "completed" },
                  { date: "2024-02-05", stage: "Proposal/Price Quote", status: "completed" },
                  { date: "2024-02-20", stage: "Negotiation/Review", status: deal.stage === "Negotiation/Review" ? "current" : "completed" },
                  { date: deal.closeDate, stage: "Closed Won", status: deal.stage === "Closed Won" ? "completed" : "pending" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`h-2 w-2 rounded-full mt-2 ${
                      item.status === "completed" ? "bg-success" : 
                      item.status === "current" ? "bg-primary" : "bg-muted"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.stage}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Team & Contacts</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {[
                  { role: "Account Executive", name: "John Doe", email: "john@acme.com" },
                  { role: "Solution Architect", name: "Jane Smith", email: "jane@acme.com" },
                  { role: "AWS Partner Manager", name: "Sarah Johnson", email: "sarah@aws.amazon.com" },
                ].map((contact) => (
                  <div key={contact.email} className="flex items-center justify-between border-b pb-2 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{contact.name}</p>
                      <p className="text-xs text-muted-foreground">{contact.role}</p>
                    </div>
                    <Button variant="ghost" size="sm">Contact</Button>
                  </div>
                ))}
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
                <p className="text-sm font-medium mb-1">Schedule Technical Review</p>
                <p className="text-xs text-muted-foreground">Due: {deal.closeDate}</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Create Private Offer</p>
                <p className="text-xs text-muted-foreground">Pending: Legal approval</p>
              </div>
              <div className="p-3 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-1">Submit ACE Update</p>
                <p className="text-xs text-muted-foreground">Due: This week</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Links</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button className="w-full" variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                View in Salesforce
              </Button>
              <Button className="w-full" variant="outline">
                <ExternalLink className="h-4 w-4 mr-2" />
                ACE Portal
              </Button>
              <Button className="w-full" variant="outline" onClick={() => navigate("/offers")}>
                <FileText className="h-4 w-4 mr-2" />
                View Related Offers
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Deal Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Win Probability</span>
                <span className="font-semibold text-success">75%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Days in Stage</span>
                <span className="font-semibold">14 days</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Activities</span>
                <span className="font-semibold">23</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Last Activity</span>
                <span className="font-semibold">2 hours ago</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
