"use client";

import { play } from "cuelume";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface ChoiceOption<T extends string = string> {
  id: T;
  label: string;
}

/**
 * The single control the docs chrome uses to switch framework, package
 * manager, or client — at every breakpoint. Call sites supply data only.
 */
export function ChoiceSelect<T extends string>({
  label,
  options,
  value,
  onValueChange,
  align,
  className,
}: {
  /** Accessible name for the control, e.g. "Framework". */
  label: string;
  options: readonly ChoiceOption<T>[];
  value: T;
  onValueChange: (value: T) => void;
  /** Which trigger edge the popup hangs from. `"end"` for a right-flush row. */
  align?: "start" | "end";
  className?: string;
}) {
  return (
    <Select<T>
      value={value}
      onValueChange={(next) => {
        if (next === null) return;
        onValueChange(next);
        play("bloom");
      }}
    >
      <SelectTrigger aria-label={label} className={cn("min-w-0", className)}>
        <SelectValue className="truncate">
          {(current: T | null) =>
            options.find((option) => option.id === current)?.label ?? label
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent align={align}>
        {options.map((option) => (
          <SelectItem key={option.id} value={option.id}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
