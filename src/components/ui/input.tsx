import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "h-11 w-full rounded-md border border-foreground/12 bg-background/70 px-4 text-sm outline-none transition placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/20",
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "min-h-32 w-full rounded-md border border-foreground/12 bg-background/70 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-gold focus:ring-2 focus:ring-gold/20",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
