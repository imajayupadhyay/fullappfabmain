import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, AlertCircle, XCircle, RefreshCw } from "lucide-react";

interface ChangeSetStatusProps {
  offerId: string;
  status: "draft" | "pending" | "published" | "failed";
  changeSetId?: string;
}

export function ChangeSetStatus({ offerId, status, changeSetId }: ChangeSetStatusProps) {
  const getStatusConfig = (status: string) => {
    const configs = {
      draft: {
        icon: Clock,
        color: "text-muted-foreground",
        bg: "bg-muted",
        label: "Draft",
        description: "Offer not yet submitted",
      },
      pending: {
        icon: RefreshCw,
        color: "text-warning",
        bg: "bg-warning/10",
        label: "Processing",
        description: "Change set being processed",
      },
      published: {
        icon: CheckCircle,
        color: "text-success",
        bg: "bg-success/10",
        label: "Published",
        description: "Offer live on marketplace",
      },
      failed: {
        icon: XCircle,
        color: "text-destructive",
        bg: "bg-destructive/10",
        label: "Failed",
        description: "Change set processing failed",
      },
    };
    return configs[status as keyof typeof configs];
  };

  const config = getStatusConfig(status);
  const Icon = config.icon;

  const stages = [
    { name: "Draft Created", status: "completed", time: "2 hours ago" },
    {
      name: "Change Set Submitted",
      status: status === "draft" ? "pending" : "completed",
      time: status === "draft" ? "-" : "1 hour ago",
    },
    {
      name: "AWS Validation",
      status:
        status === "draft"
          ? "pending"
          : status === "pending"
          ? "current"
          : status === "failed"
          ? "failed"
          : "completed",
      time:
        status === "draft" ? "-" : status === "pending" ? "In progress..." : "30 minutes ago",
    },
    {
      name: "Published",
      status: status === "published" ? "completed" : "pending",
      time: status === "published" ? "15 minutes ago" : "-",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Change Set Status</CardTitle>
          <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${config.bg}`}>
            <Icon className={`h-4 w-4 ${config.color} ${status === "pending" ? "animate-spin" : ""}`} />
            <span className={`text-sm font-medium ${config.color}`}>{config.label}</span>
          </div>
        </div>
        <CardDescription>{config.description}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {changeSetId && (
          <div className="p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground mb-1">Change Set ID</p>
            <p className="text-sm font-mono">{changeSetId}</p>
          </div>
        )}

        <div className="space-y-3">
          {stages.map((stage, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <div
                className={`h-2 w-2 rounded-full mt-2 ${
                  stage.status === "completed"
                    ? "bg-success"
                    : stage.status === "current"
                    ? "bg-primary animate-pulse"
                    : stage.status === "failed"
                    ? "bg-destructive"
                    : "bg-muted"
                }`}
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium">{stage.name}</p>
                  <p className="text-xs text-muted-foreground">{stage.time}</p>
                </div>
                {stage.status === "failed" && (
                  <p className="text-xs text-destructive mt-1">
                    Validation error: Invalid product dimension configuration
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {status === "pending" && (
          <div className="flex items-start gap-2 p-3 bg-warning/10 rounded-lg border border-warning/20">
            <AlertCircle className="h-4 w-4 text-warning mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-warning">Processing Change Set</p>
              <p className="text-xs text-muted-foreground mt-1">
                This typically takes 2-5 minutes. You'll be notified when complete.
              </p>
            </div>
          </div>
        )}

        {status === "failed" && (
          <div className="flex items-start gap-2 p-3 bg-destructive/10 rounded-lg border border-destructive/20">
            <XCircle className="h-4 w-4 text-destructive mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-destructive">Change Set Failed</p>
              <p className="text-xs text-muted-foreground mt-1">
                Review the validation errors and resubmit the offer.
              </p>
            </div>
          </div>
        )}

        <div className="pt-3 border-t space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Offer ID</span>
            <span className="font-mono">{offerId}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">API Endpoint</span>
            <span className="font-mono text-xs">us-east-1</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Last Updated</span>
            <span>2 minutes ago</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
