"use client";

import { CaretDownIcon } from "@phosphor-icons/react";
import * as Select from "@radix-ui/react-select";
import { useCurrency } from "@/components/providers/CurrencyProvider";
import { currencies, currencyNames, type Currency } from "@/lib/currency";

export default function CurrencySelect({ onOpenChange }: { onOpenChange?: (open: boolean) => void }) {
  const { currency, setCurrency } = useCurrency();

  return (
    <Select.Root value={currency} onValueChange={(v) => setCurrency(v as Currency)} onOpenChange={onOpenChange}>
      <Select.Trigger
        data-no-drag
        aria-label="Choose currency"
       className="relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-ink/15 bg-snow px-3 py-1.5 text-xs font-bold text-ink outline-none transition-colors duration-300 hover:border-ink focus-visible:ring-2 focus-visible:ring-brass data-[state=open]:border-ink"
      >
        <Select.Value />
        <Select.Icon>
          <CaretDownIcon size={12} weight="bold" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          align="end"
          sideOffset={8}
          data-lenis-prevent
          className="z-70 min-w-56 overflow-hidden rounded-2xl border border-snow/15 bg-ink p-1.5 text-snow shadow-2xl data-[state=closed]:animate-[select-out_0.15s_ease-in] data-[state=open]:animate-[select-in_0.25s_ease-out]"
        >
          <Select.Viewport>
            {currencies.map((code) => (
              <Select.Item
                key={code}
                value={code}
                className="flex cursor-pointer items-center justify-between gap-8 rounded-xl px-4 py-2.5 text-sm font-semibold outline-none transition-colors data-highlighted:bg-snow/10 data-highlighted:text-brass data-[state=checked]:text-brass"
              >
                <Select.ItemText>{code}</Select.ItemText>
                <span className="text-xs font-normal text-snow/50">{currencyNames[code]}</span>
              </Select.Item>
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
}