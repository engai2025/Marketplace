import { ProfileForm } from "@/components/account/profile-form";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Account",
  description: "Profile details saved on this device.",
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <ProfileForm />;
}
