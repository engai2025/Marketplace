"use client";

import { getVariant } from "@/lib/catalog";
import { maxPurchasable } from "@/lib/pricing";
import type { CartLineInput, PlacedOrder, Profile, SavedAddress } from "@/lib/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type StoreState = {
  cart: CartLineInput[];
  wishlist: string[];
  orders: PlacedOrder[];
  profile: Profile;
  addresses: SavedAddress[];
  recent: string[];
  announcementDismissed: boolean;
  discountCode: string;
  cartOpen: boolean;
  hydrated: boolean;
  setHydrated: (hydrated: boolean) => void;
  setCartOpen: (open: boolean) => void;
  addItem: (variantId: string, quantity: number) => { ok: true; capped: boolean; max: number } | { ok: false; message: string };
  setQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => boolean;
  addOrder: (order: PlacedOrder) => void;
  saveProfile: (profile: Profile) => void;
  saveAddress: (address: Omit<SavedAddress, "id" | "isDefault"> & { id?: string; isDefault?: boolean }) => void;
  removeAddress: (id: string) => void;
  addRecent: (slug: string) => void;
  dismissAnnouncement: () => void;
  setDiscountCode: (code: string) => void;
  subscribe: (email: string) => "saved" | "exists";
  subscribers: string[];
};

const emptyProfile: Profile = { name: "", email: "", phone: "" };

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      orders: [],
      profile: emptyProfile,
      addresses: [],
      recent: [],
      announcementDismissed: false,
      discountCode: "",
      cartOpen: false,
      hydrated: false,
      subscribers: [],
      setHydrated: (hydrated) => set({ hydrated }),
      setCartOpen: (cartOpen) => set({ cartOpen }),
      addItem: (variantId, quantity) => {
        const found = getVariant(variantId);
        if (!found || found.variant.stock <= 0) {
          return { ok: false, message: "That option is sold out." };
        }
        const max = maxPurchasable(found.variant.stock);
        const existing = get().cart.find((line) => line.variantId === variantId)?.quantity ?? 0;
        const next = Math.min(max, existing + quantity);
        if (next <= existing) {
          return { ok: false, message: `You can add up to ${max} of this option.` };
        }
        set({
          cart: existing
            ? get().cart.map((line) => (line.variantId === variantId ? { ...line, quantity: next } : line))
            : [...get().cart, { variantId, quantity: next }],
        });
        return { ok: true, capped: next < existing + quantity, max };
      },
      setQuantity: (variantId, quantity) => {
        const found = getVariant(variantId);
        if (!found) {
          set({ cart: get().cart.filter((line) => line.variantId !== variantId) });
          return;
        }
        const max = maxPurchasable(found.variant.stock);
        const next = Math.max(1, Math.min(max, Math.floor(quantity)));
        set({
          cart: get().cart.map((line) => (line.variantId === variantId ? { ...line, quantity: next } : line)),
        });
      },
      removeItem: (variantId) => set({ cart: get().cart.filter((line) => line.variantId !== variantId) }),
      clearCart: () => set({ cart: [] }),
      toggleWishlist: (slug) => {
        const has = get().wishlist.includes(slug);
        set({
          wishlist: has ? get().wishlist.filter((item) => item !== slug) : [...get().wishlist, slug],
        });
        return !has;
      },
      addOrder: (order) => set({ orders: [order, ...get().orders.filter((item) => item.number !== order.number)] }),
      saveProfile: (profile) => set({ profile }),
      saveAddress: (address) => {
        const addresses = get().addresses;
        const id = address.id ?? crypto.randomUUID();
        const isDefault = address.isDefault ?? addresses.length === 0;
        const nextAddress: SavedAddress = {
          id,
          fullName: address.fullName,
          line1: address.line1,
          line2: address.line2,
          city: address.city,
          region: address.region,
          postalCode: address.postalCode,
          country: address.country,
          phone: address.phone,
          isDefault,
        };
        const without = addresses.filter((item) => item.id !== id);
        const next = [...without, nextAddress].map((item) => ({
          ...item,
          isDefault: isDefault ? item.id === id : item.isDefault,
        }));
        if (!next.some((item) => item.isDefault) && next[0]) next[0].isDefault = true;
        set({ addresses: next });
      },
      removeAddress: (id) => {
        const next = get().addresses.filter((item) => item.id !== id);
        if (next[0] && !next.some((item) => item.isDefault)) next[0].isDefault = true;
        set({ addresses: next });
      },
      addRecent: (slug) => set({ recent: [slug, ...get().recent.filter((item) => item !== slug)].slice(0, 8) }),
      dismissAnnouncement: () => set({ announcementDismissed: true }),
      setDiscountCode: (code) => set({ discountCode: code.trim().toUpperCase() }),
      subscribe: (email) => {
        const normalized = email.trim().toLowerCase();
        if (get().subscribers.includes(normalized)) return "exists";
        set({ subscribers: [...get().subscribers, normalized] });
        return "saved";
      },
    }),
    {
      name: "alder-store",
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        orders: state.orders,
        profile: state.profile,
        addresses: state.addresses,
        recent: state.recent,
        announcementDismissed: state.announcementDismissed,
        discountCode: state.discountCode,
        subscribers: state.subscribers,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true);
      },
    },
  ),
);

export function useHydrated() {
  return useStore((state) => state.hydrated);
}
