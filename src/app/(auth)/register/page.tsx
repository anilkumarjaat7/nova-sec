import type { Metadata } from "next";
import { AuthForm } from "@/components/forms/auth-forms";

export const metadata: Metadata = {
  title: "Register",
};

export default function RegisterPage() {
  return <AuthForm mode="register" />;
}
