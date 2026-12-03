import { AddressBook } from "@/components/account/address-book";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Addresses",
  robots: { index: false, follow: false },
};

export default function AddressesPage() {
  return <AddressBook />;
}
