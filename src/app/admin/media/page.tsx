import type { Metadata } from "next";
import { CloudinaryUploader } from "@/components/media/cloudinary-uploader";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Media Library",
};

export default function AdminMediaPage() {
  return (
    <>
      <CardHeader>
        <CardTitle className="font-serif text-3xl">Media Library</CardTitle>
      </CardHeader>
      <CardContent>
        <CloudinaryUploader folder="nova/admin/media" />
      </CardContent>
    </>
  );
}
