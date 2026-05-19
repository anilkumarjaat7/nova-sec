import type { Metadata } from "next";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Seller Profile",
};

export default function SellerProfilePage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid max-w-2xl gap-4">
          <Input defaultValue="Lina Hart" />
          <Input defaultValue="lina@seller.test" />
          <Textarea defaultValue="Specialist seller for premium modular display systems." />
          <Button type="button">Update Profile</Button>
        </form>
      </CardContent>
    </>
  );
}
