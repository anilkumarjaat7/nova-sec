"use client";

import { Button } from "@/components/ui/button";

export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html lang="en">
      <body>
        <main className="grid min-h-screen place-items-center px-4 text-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Error</p>
            <h1 className="mt-3 font-serif text-5xl font-semibold">Something slipped out of alignment.</h1>
            <p className="mt-4 text-muted-foreground">Try again, or contact support if the issue persists.</p>
            <Button className="mt-8" onClick={reset}>Try again</Button>
          </div>
        </main>
      </body>
    </html>
  );
}
