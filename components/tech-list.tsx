import { cn } from "@/lib/utils";

interface TechListProps {
  items: readonly string[];
  className?: string;
  /** Accessible name for the list, e.g. "Stack for SECOP II". */
  label: string;
}

/**
 * Technology chips, set in mono.
 *
 * The markup was previously inlined in three sections and had already drifted
 * apart. Mono is doing real work here: it separates machine names from prose,
 * so a stack scans as data instead of reading as another sentence.
 */
export function TechList({ items, className, label }: TechListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li
          key={item}
          className="rounded border border-line-1 bg-surface-2 px-2 py-1 font-mono text-[11px] leading-none text-text-3"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
