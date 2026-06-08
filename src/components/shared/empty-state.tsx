import Link from "next/link";
import { cn } from "@/lib/utils";

interface EmptyStateProps {
  emoji?: string;
  title: string;
  description?: string;
  cta?: { label: string; href: string };
  className?: string;
}

export function EmptyState({
  emoji,
  title,
  description,
  cta,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-16 text-center",
        className,
      )}
    >
      {emoji && <p className="text-4xl mb-3">{emoji}</p>}
      <p className="text-sm font-medium text-foreground">{title}</p>
      {description && (
        <p className="mt-1 text-xs text-muted-foreground max-w-xs">
          {description}
        </p>
      )}
      {cta && (
        <Link
          href={cta.href}
          className="mt-4 inline-block px-4 py-2 text-sm font-medium text-primary hover:underline"
        >
          {cta.label} →
        </Link>
      )}
    </div>
  );
}
