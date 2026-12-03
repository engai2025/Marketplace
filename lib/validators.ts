import { countries } from "@/lib/types";
import { z } from "zod";

export const checkoutSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(120),
  fullName: z.string().trim().min(2, "Enter the recipient's name.").max(80),
  line1: z.string().trim().min(3, "Enter a street address.").max(120),
  line2: z.string().trim().max(80).optional(),
  city: z.string().trim().min(2, "Enter a city.").max(80),
  region: z.string().trim().min(2, "Enter a state or region.").max(80),
  postalCode: z.string().trim().min(3, "Enter a postal code.").max(12),
  country: z.enum(countries),
  phone: z.string().trim().min(7, "Enter a phone number.").max(20),
  shippingMethod: z.enum(["standard", "express"]),
  discountCode: z.string().trim().max(40).optional(),
  acknowledge: z.boolean().refine((value) => value, {
    message: "Confirm that this demo checkout will not charge a card.",
  }),
  saveAddress: z.boolean().optional(),
});

export const placeOrderSchema = checkoutSchema.extend({
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1, "Your cart is empty."),
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(80),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  message: z.string().trim().min(10, "Enter a message of at least 10 characters.").max(1000),
});

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address.").max(120),
});

export const profileSchema = z.object({
  name: z.string().trim().max(80),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address.").max(120)]),
  phone: z.string().trim().max(20),
});

export const addressSchema = checkoutSchema.pick({
  fullName: true,
  line1: true,
  line2: true,
  city: true,
  region: true,
  postalCode: true,
  country: true,
  phone: true,
});

export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type NewsletterInput = z.infer<typeof newsletterSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
