"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";

export function FAQList({
  items,
}: {
  items: { question: string; answer: string }[];
}) {
  return (
    <Accordion.Root type="single" collapsible className="grid gap-3">
      {items.map((item) => (
        <Accordion.Item
          key={item.question}
          value={item.question}
          className="rounded-lg border border-foreground/10 bg-background/70 px-5"
        >
          <Accordion.Header>
            <Accordion.Trigger className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold">
              {item.question}
              <ChevronDown className="h-4 w-4 shrink-0 transition data-[state=open]:rotate-180" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Content className="overflow-hidden pb-5 text-sm leading-7 text-muted-foreground">
            {item.answer}
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
