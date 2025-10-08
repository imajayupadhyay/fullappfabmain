import { useParams, useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Edit, Trash2, Send, Copy } from "lucide-react";
import { mockOffers } from "@/lib/mockData";
import { toast } from "sonner";
import { ChangeSetStatus } from "@/components/ChangeSetStatus";

export default function OfferDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const offer = mockOffers.find(o => o.id === id);

  if (!offer) {
    return (
      <div className="space-y-6">
        <Button variant="ghost" onClick={() => navigate("/offers")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Offers
        </Button>
        <Card>
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">Offer not found</p>
          </CardContent>
        </Card>
      </div>
    );
  }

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

  const copyOfferId = () => {
    navigator.clipboard.writeText(offer.id);
    toast.success("Offer ID copied to clipboard");
  };

  const copyAcceptanceLink = () => {
    const link = `https://aws.amazon.com/marketplace/pp/${offer.product}?offer=${offer.id}`;
    navigator.clipboard.writeText(link);
    toast.success("Acceptance link copied to clipboard");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" onClick={() => navigate("/offers")}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Offers
        </Button>
        <div className="flex gap-2">
          <Button variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit
          </Button>
          {offer.status === "draft" && (
            <Button>
              <Send className="h-4 w-4 mr-2" />
              Submit Offer
            </Button>
          )}
          <Button variant="destructive" size="icon">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{offer.name}</CardTitle>
                  <CardDescription className="mt-2">
                    Private Offer • Created {offer.createdAt}
                  </CardDescription>
                </div>
                {getStatusBadge(offer.status)}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Offer ID</p>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-mono">{offer.id}</p>
                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={copyOfferId}>
                      <Copy className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Contract Value</p>
                  <p className="text-2xl font-bold">${offer.value.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Product Code</p>
                  <p className="text-sm font-mono">{offer.product}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Expiry Date</p>
                  <p className="text-sm">{offer.expiryDate}</p>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Buyer Information</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">AWS Account ID</span>
                    <span className="text-sm font-mono">{offer.buyerAccount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Account Type</span>
                    <span className="text-sm">Standard</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Region</span>
                    <span className="text-sm">us-east-1</span>
                  </div>
                </div>
              </div>

              <Separator />

              <div>
                <p className="text-sm font-medium text-muted-foreground mb-2">Pricing Details</p>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm">Payment Schedule</span>
                    <span className="text-sm">Annual</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">License Model</span>
                    <span className="text-sm">Subscription</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Dimensions</span>
                    <span className="text-sm">500 Users, 10TB Storage</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Offer Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { date: offer.createdAt, event: "Offer Created", status: "completed" },
                  { date: "2024-02-16", event: "Change Set Submitted", status: offer.status === "draft" ? "pending" : "completed" },
                  { date: "2024-02-17", event: "Offer Published", status: offer.status === "pending" || offer.status === "accepted" ? "completed" : "pending" },
                  { date: offer.status === "accepted" ? "2024-02-20" : "-", event: "Offer Accepted", status: offer.status === "accepted" ? "completed" : "pending" },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className={`h-2 w-2 rounded-full mt-2 ${
                      item.status === "completed" ? "bg-success" : "bg-muted"
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm font-medium">{item.event}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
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
              <Button className="w-full" variant="outline" onClick={copyAcceptanceLink}>
                <Copy className="h-4 w-4 mr-2" />
                Copy Acceptance Link
              </Button>
              <Button className="w-full" variant="outline">
                <Send className="h-4 w-4 mr-2" />
                Send to Buyer
              </Button>
              <Button className="w-full" variant="outline">
                View in AWS Console
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Change History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="border-b pb-2">
                  <p className="font-medium">Initial Creation</p>
                  <p className="text-xs text-muted-foreground">by John Doe • {offer.createdAt}</p>
                </div>
                {offer.status !== "draft" && (
                  <div className="border-b pb-2">
                    <p className="font-medium">Submitted for Review</p>
                    <p className="text-xs text-muted-foreground">by John Doe • 2024-02-16</p>
                  </div>
                )}
                {offer.status === "accepted" && (
                  <div className="pb-2">
                    <p className="font-medium">Accepted by Buyer</p>
                    <p className="text-xs text-muted-foreground">2024-02-20</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <ChangeSetStatus
            offerId={offer.id}
            status={
              offer.status === "draft"
                ? "draft"
                : offer.status === "pending"
                ? "pending"
                : offer.status === "accepted"
                ? "published"
                : "published"
            }
            changeSetId={`cs-${offer.id.toLowerCase()}`}
          />

          <Card>
            <CardHeader>
              <CardTitle>Related Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Linked Deal</span>
                <Button variant="link" className="h-auto p-0" onClick={() => navigate("/deals")}>
                  DEAL-001
                </Button>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Entitlements</span>
                <Button variant="link" className="h-auto p-0" onClick={() => navigate("/entitlements")}>
                  View (2)
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
