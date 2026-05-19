"use client";

import { Drawer as VaulDrawer } from "vaul";
import { cn } from "@/lib/utils";

export function Drawer({
  trigger,
  title,
  children,
}: {
  trigger: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <VaulDrawer.Root>
      <VaulDrawer.Trigger asChild>{trigger}</VaulDrawer.Trigger>
      <VaulDrawer.Portal>
        <VaulDrawer.Overlay className="fixed inset-0 z-50 bg-black/60" />
        <VaulDrawer.Content
          className={cn(
            "fixed bottom-0 left-0 right-0 z-50 rounded-t-lg border border-foreground/10 bg-background p-6 outline-none",
          )}
        >
          <div className="mx-auto mb-5 h-1.5 w-12 rounded-full bg-foreground/20" />
          <VaulDrawer.Title className="text-lg font-semibold">{title}</VaulDrawer.Title>
          <div className="mt-5">{children}</div>
        </VaulDrawer.Content>
      </VaulDrawer.Portal>
    </VaulDrawer.Root>
  );
}
