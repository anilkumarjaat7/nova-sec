import type { Metadata } from "next";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Employee Profile",
};

export default function EmployeeProfilePage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="grid max-w-2xl gap-4">
          <Input defaultValue="Milan Shah" />
          <Input defaultValue="milan@nova.test" />
          <Textarea defaultValue="Production manager focused on venue logistics and client calm." />
          <Button type="button">Update Profile</Button>
        </form>
      </CardContent>
    </>
  );
}
