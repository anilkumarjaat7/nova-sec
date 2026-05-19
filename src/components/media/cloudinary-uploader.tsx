"use client";

import { ImagePlus, Loader2, Trash2 } from "lucide-react";
import Image from "next/image";
import { useCallback, useState } from "react";
import { useDropzone } from "@/hooks/use-dropzone";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type UploadedAsset = {
  publicId: string;
  secureUrl: string;
  width?: number;
  height?: number;
};

export function CloudinaryUploader({ folder = "nova/media" }: { folder?: string }) {
  const [assets, setAssets] = useState<UploadedAsset[]>([]);
  const [pending, setPending] = useState(false);

  const upload = useCallback(
    async (files: File[]) => {
      if (!files.length) return;
      setPending(true);
      const body = new FormData();
      files.forEach((file) => body.append("files", file));
      body.set("folder", folder);

      const response = await fetch("/api/media/upload", {
        method: "POST",
        body,
      });
      const payload = await response.json();
      setPending(false);

      if (payload.ok) {
        setAssets((current) => [...payload.data.assets, ...current]);
      }
    },
    [folder],
  );

  const dropzone = useDropzone({ onFiles: upload });

  async function remove(publicId: string) {
    await fetch("/api/media/delete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ publicId }),
    });
    setAssets((current) => current.filter((asset) => asset.publicId !== publicId));
  }

  return (
    <div className="grid gap-5">
      <Card
        className="flex min-h-52 cursor-pointer flex-col items-center justify-center border-dashed p-8 text-center"
        {...dropzone.rootProps}
      >
        <input {...dropzone.inputProps} />
        {pending ? (
          <Loader2 className="h-9 w-9 animate-spin text-gold" />
        ) : (
          <ImagePlus className="h-9 w-9 text-gold" />
        )}
        <h3 className="mt-4 font-semibold">Drag and drop media</h3>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Upload product galleries, blog covers, case study photography, and brand assets to Cloudinary.
        </p>
      </Card>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {assets.map((asset) => (
          <Card key={asset.publicId} className="overflow-hidden">
            <div className="relative aspect-video">
              <Image
                src={asset.secureUrl}
                alt={asset.publicId}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-3 p-3">
              <p className="truncate text-xs text-muted-foreground">{asset.publicId}</p>
              <Button aria-label="Delete image" size="icon" variant="ghost" onClick={() => remove(asset.publicId)}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
