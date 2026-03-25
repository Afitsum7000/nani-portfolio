import { cn } from "@/lib/utils";

export function Panel({
  children,
  className,
  glow,
}: {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border/80 bg-surface/90 p-6 shadow-sm backdrop-blur-sm",
        glow && "glow-ring",
        className,
      )}
    >
      {children}
    </div>
  );
}
