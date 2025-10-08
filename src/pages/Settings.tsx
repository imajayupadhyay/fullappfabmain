import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground mt-1">
          Manage your account, team, and platform configuration
        </p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="team">Team & Access</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Organization Details</CardTitle>
              <CardDescription>
                Manage your organization's basic information
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="org-name">Organization Name</Label>
                <Input id="org-name" defaultValue="Acme Software Inc" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="aws-seller-id">AWS Seller ID</Label>
                <Input id="aws-seller-id" defaultValue="A1B2C3D4E5F6G7" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="aws-region">Default AWS Region</Label>
                <Input id="aws-region" defaultValue="us-east-1" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Salesforce Configuration</CardTitle>
              <CardDescription>
                Configure Salesforce integration settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="sf-instance">Salesforce Instance URL</Label>
                <Input id="sf-instance" defaultValue="https://acme.my.salesforce.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="sf-fields">Custom Field Mappings</Label>
                <Input id="sf-fields" placeholder="Procurement_Method__c, Marketplace_Status__c" />
              </div>
              <Button variant="outline">Test Connection</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>
                Manage users and their permissions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  { name: "John Doe", email: "john@acme.com", role: "Admin" },
                  { name: "Jane Smith", email: "jane@acme.com", role: "RevOps" },
                  { name: "Mike Johnson", email: "mike@acme.com", role: "Sales" },
                  { name: "Sarah Wilson", email: "sarah@acme.com", role: "Finance" },
                ].map((member) => (
                  <div key={member.email} className="flex items-center justify-between border-b pb-3 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.email}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-muted-foreground">{member.role}</span>
                      <Button variant="ghost" size="sm">Edit</Button>
                    </div>
                  </div>
                ))}
              </div>
              <Separator />
              <Button>Invite Team Member</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Product Catalog</CardTitle>
              <CardDescription>
                Manage your marketplace products and offer templates
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                {[
                  { code: "prod-abc123", name: "Enterprise SaaS Platform", status: "active" },
                  { code: "prod-xyz789", name: "Professional Analytics Suite", status: "active" },
                  { code: "prod-def456", name: "Starter Package", status: "active" },
                ].map((product) => (
                  <div key={product.code} className="flex items-center justify-between border-b pb-3 last:border-0">
                    <div>
                      <p className="text-sm font-medium">{product.name}</p>
                      <p className="text-xs text-muted-foreground font-mono">{product.code}</p>
                    </div>
                    <Button variant="ghost" size="sm">Configure</Button>
                  </div>
                ))}
              </div>
              <Separator />
              <Button>Add Product</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>
                Choose what notifications you want to receive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-offers">Private Offer Updates</Label>
                  <p className="text-xs text-muted-foreground">
                    Notify when offers are accepted or expired
                  </p>
                </div>
                <Switch id="notif-offers" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-usage">Usage Posting Failures</Label>
                  <p className="text-xs text-muted-foreground">
                    Alert when usage metering fails
                  </p>
                </div>
                <Switch id="notif-usage" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-renewals">Renewal Reminders</Label>
                  <p className="text-xs text-muted-foreground">
                    Reminder for upcoming contract expirations
                  </p>
                </div>
                <Switch id="notif-renewals" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="notif-deals">ACE Deal Status Changes</Label>
                  <p className="text-xs text-muted-foreground">
                    Updates on co-sell deal progression
                  </p>
                </div>
                <Switch id="notif-deals" defaultChecked />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
