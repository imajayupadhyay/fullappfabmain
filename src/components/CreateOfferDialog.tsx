import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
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
import { toast } from "sonner";
import { privateOfferSchema, type PrivateOfferInput } from "@/lib/schemas";
import { Plus, Trash2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface CreateOfferDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CreateOfferDialog({ open, onOpenChange }: CreateOfferDialogProps) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Partial<PrivateOfferInput>>({
    paymentSchedule: "annual",
    dimensions: [{ name: "Users", quantity: 100 }],
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (isDraft: boolean) => {
    try {
      const validated = privateOfferSchema.parse({
        ...formData,
        value: Number(formData.value),
      });

      // In real app, make API call here
      toast.success(isDraft ? "Offer saved as draft" : "Offer submitted successfully");
      onOpenChange(false);
      navigate("/offers");
    } catch (error: any) {
      if (error.errors) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err: any) => {
          const field = err.path[0];
          newErrors[field] = err.message;
        });
        setErrors(newErrors);
        toast.error("Please fix the validation errors");
      }
    }
  };

  const addDimension = () => {
    setFormData({
      ...formData,
      dimensions: [...(formData.dimensions || []), { name: "", quantity: 0 }],
    });
  };

  const removeDimension = (index: number) => {
    const newDimensions = formData.dimensions?.filter((_, i) => i !== index);
    setFormData({ ...formData, dimensions: newDimensions });
  };

  const updateDimension = (index: number, field: "name" | "quantity", value: string | number) => {
    const newDimensions = [...(formData.dimensions || [])];
    newDimensions[index] = { ...newDimensions[index], [field]: value };
    setFormData({ ...formData, dimensions: newDimensions });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Private Offer</DialogTitle>
          <DialogDescription>
            Configure a new private offer for AWS Marketplace. All fields are validated.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">
              Offer Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Enterprise Annual Plan"
              value={formData.name || ""}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
            {errors.name && <p className="text-xs text-destructive">{errors.name}</p>}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="buyer">
              Buyer AWS Account ID <span className="text-destructive">*</span>
            </Label>
            <Input
              id="buyer"
              placeholder="123456789012"
              maxLength={12}
              value={formData.buyerAccount || ""}
              onChange={(e) => setFormData({ ...formData, buyerAccount: e.target.value })}
            />
            {errors.buyerAccount && (
              <p className="text-xs text-destructive">{errors.buyerAccount}</p>
            )}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="product">
              Product Code <span className="text-destructive">*</span>
            </Label>
            <Select
              value={formData.productCode}
              onValueChange={(value) => setFormData({ ...formData, productCode: value })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select product" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="prod-abc123">
                  prod-abc123 - Enterprise SaaS Platform
                </SelectItem>
                <SelectItem value="prod-xyz789">
                  prod-xyz789 - Professional Analytics Suite
                </SelectItem>
                <SelectItem value="prod-def456">prod-def456 - Starter Package</SelectItem>
              </SelectContent>
            </Select>
            {errors.productCode && <p className="text-xs text-destructive">{errors.productCode}</p>}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="value">
                Contract Value ($) <span className="text-destructive">*</span>
              </Label>
              <Input
                id="value"
                type="number"
                placeholder="125000"
                value={formData.value || ""}
                onChange={(e) => setFormData({ ...formData, value: Number(e.target.value) })}
              />
              {errors.value && <p className="text-xs text-destructive">{errors.value}</p>}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="payment">
                Payment Schedule <span className="text-destructive">*</span>
              </Label>
              <Select
                value={formData.paymentSchedule}
                onValueChange={(value: any) => setFormData({ ...formData, paymentSchedule: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="annual">Annual</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="monthly">Monthly</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="expiry">
              Expiry Date <span className="text-destructive">*</span>
            </Label>
            <Input
              id="expiry"
              type="date"
              value={formData.expiryDate || ""}
              onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
            />
            {errors.expiryDate && <p className="text-xs text-destructive">{errors.expiryDate}</p>}
          </div>

          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label>
                Dimensions <span className="text-destructive">*</span>
              </Label>
              <Button type="button" variant="outline" size="sm" onClick={addDimension}>
                <Plus className="h-3 w-3 mr-1" />
                Add
              </Button>
            </div>
            <div className="space-y-2">
              {formData.dimensions?.map((dim, idx) => (
                <Card key={idx}>
                  <CardContent className="pt-4">
                    <div className="flex gap-2">
                      <div className="flex-1 grid gap-2">
                        <Input
                          placeholder="Dimension name (e.g., Users)"
                          value={dim.name}
                          onChange={(e) => updateDimension(idx, "name", e.target.value)}
                        />
                      </div>
                      <div className="w-32 grid gap-2">
                        <Input
                          type="number"
                          placeholder="Quantity"
                          value={dim.quantity}
                          onChange={(e) =>
                            updateDimension(idx, "quantity", Number(e.target.value))
                          }
                        />
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeDimension(idx)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            {errors.dimensions && <p className="text-xs text-destructive">{errors.dimensions}</p>}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="terms">Custom Terms (Optional)</Label>
            <Textarea
              id="terms"
              placeholder="Additional contract terms and conditions..."
              rows={3}
              maxLength={5000}
              value={formData.terms || ""}
              onChange={(e) => setFormData({ ...formData, terms: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">
              {formData.terms?.length || 0} / 5000 characters
            </p>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => handleSubmit(true)}>
            Save as Draft
          </Button>
          <Button onClick={() => handleSubmit(false)}>Create & Submit</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
