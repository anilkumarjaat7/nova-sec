import type { Metadata } from "next";
import { AuthForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Verify Email",
};

export default function VerifyEmailPage() {
  return <AuthForm mode="verify" />;
}
