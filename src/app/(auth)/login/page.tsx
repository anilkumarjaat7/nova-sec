import type { Metadata } from "next";
import { AuthForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Login",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
