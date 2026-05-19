import type { Metadata } from "next";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Settings",
};

export default function AdminSettingsPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Settings</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid max-w-2xl gap-4">
          <label className="grid gap-2 text-sm font-medium">
            Site name
            <Input defaultValue="Nova Worldwide" />
          </label>
          <label className="grid gap-2 text-sm font-medium">
            Support email
            <Input defaultValue="studio@nova-worldwide.com" />
          </label>
          <Button type="button">Save Settings</Button>
        </form>
      </CardContent>
    </>
  );
}
