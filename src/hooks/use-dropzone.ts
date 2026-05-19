"use client";

import { useCallback, useState } from "react";

export function useDropzone({ onFiles }: { onFiles: (files: File[]) => void }) {
  const [dragging, setDragging] = useState(false);

  const handleFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      onFiles(Array.from(fileList));
    },
    [onFiles],
  );

  return {
    dragging,
    rootProps: {
      onDragOver: (event: React.DragEvent) => {
        event.preventDefault();
        setDragging(true);
      },
      onDragLeave: () => setDragging(false),
      onDrop: (event: React.DragEvent) => {
        event.preventDefault();
        setDragging(false);
        handleFiles(event.dataTransfer.files);
      },
      onClick: () => document.getElementById("cloudinary-upload")?.click(),
      "data-dragging": dragging,
    },
    inputProps: {
      id: "cloudinary-upload",
      type: "file",
      multiple: true,
      accept: "image/*,video/*,application/pdf",
      className: "sr-only",
      onChange: (event: React.ChangeEvent<HTMLInputElement>) => handleFiles(event.target.files),
    },
  };
}
