import { cn } from "@/lib/cn";

export function Container({
  className,
  children,
  size = "default",
}: {
  className?: string;
  children: React.ReactNode;
  size?: "default" | "wide" | "narrow";
}) {
  const max =
    size === "wide"
      ? "max-w-[1440px]"
      : size === "narrow"
        ? "max-w-3xl"
        : "max-w-[1280px]";
  return (
    <div
      className={cn(
        "mx-auto w-full px-6 md:px-10 lg:px-14 2xl:px-20",
        max,
        className
      )}
    >
      {children}
    </div>
  );
}
