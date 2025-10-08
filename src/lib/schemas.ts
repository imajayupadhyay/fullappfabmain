import { z } from "zod";

// Private Offer Creation Schema
export const privateOfferSchema = z.object({
  name: z.string()
    .trim()
    .min(3, "Offer name must be at least 3 characters")
    .max(100, "Offer name must be less than 100 characters"),
  buyerAccount: z.string()
    .trim()
    .regex(/^\d{12}$/, "AWS Account ID must be exactly 12 digits")
    .length(12, "AWS Account ID must be exactly 12 digits"),
  productCode: z.string()
    .trim()
    .min(1, "Product code is required")
    .regex(/^prod-[a-z0-9]+$/, "Invalid product code format"),
  value: z.number()
    .positive("Contract value must be positive")
    .min(1, "Minimum contract value is $1")
    .max(100000000, "Maximum contract value is $100M"),
  expiryDate: z.string()
    .min(1, "Expiry date is required")
    .refine((date) => {
      const selectedDate = new Date(date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return selectedDate >= today;
    }, "Expiry date must be in the future"),
  paymentSchedule: z.enum(["annual", "quarterly", "monthly"]),
  dimensions: z.array(z.object({
    name: z.string().min(1, "Dimension name is required"),
    quantity: z.number().positive("Quantity must be positive"),
  })).min(1, "At least one dimension is required"),
  terms: z.string()
    .trim()
    .max(5000, "Terms must be less than 5000 characters")
    .optional(),
});

// Product Metadata Schema
export const productMetadataSchema = z.object({
  productCode: z.string()
    .trim()
    .min(1, "Product code is required")
    .regex(/^prod-[a-z0-9]+$/, "Invalid product code format"),
  productName: z.string()
    .trim()
    .min(3, "Product name must be at least 3 characters")
    .max(100, "Product name must be less than 100 characters"),
  description: z.string()
    .trim()
    .max(1000, "Description must be less than 1000 characters")
    .optional(),
  visibility: z.enum(["public", "private", "limited"]),
  categories: z.array(z.string()).min(1, "At least one category is required"),
  dimensions: z.array(z.object({
    name: z.string().min(1, "Dimension name is required"),
    unit: z.string().min(1, "Unit is required"),
    description: z.string().optional(),
  })).min(1, "At least one dimension is required"),
  regions: z.array(z.string()).min(1, "At least one region is required"),
});

// Offer Template Schema
export const offerTemplateSchema = z.object({
  templateName: z.string()
    .trim()
    .min(3, "Template name must be at least 3 characters")
    .max(50, "Template name must be less than 50 characters"),
  productCode: z.string()
    .trim()
    .regex(/^prod-[a-z0-9]+$/, "Invalid product code format"),
  paymentSchedule: z.enum(["annual", "quarterly", "monthly"]),
  defaultDimensions: z.array(z.object({
    name: z.string(),
    quantity: z.number().positive(),
  })),
  defaultTerms: z.string().max(5000).optional(),
});

export type PrivateOfferInput = z.infer<typeof privateOfferSchema>;
export type ProductMetadataInput = z.infer<typeof productMetadataSchema>;
export type OfferTemplateInput = z.infer<typeof offerTemplateSchema>;
