import { Container } from "@/components/container";

export default function Loading() {
  return (
    <section className="pt-12 md:pt-20 pb-16 md:pb-24">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-x-6 lg:gap-x-10">
          <div className="col-span-12 md:col-span-3">
            <div className="eyebrow opacity-60">Loading…</div>
          </div>
          <div className="col-span-12 md:col-span-9 space-y-6">
            <Skeleton className="h-16 w-3/4 max-w-3xl" />
            <Skeleton className="h-16 w-2/3 max-w-2xl" />
            <Skeleton className="h-4 w-1/2 max-w-xl mt-12" />
            <Skeleton className="h-4 w-1/3 max-w-md" />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={`bg-foreground/[0.05] ${className ?? ""}`}
      aria-hidden
    />
  );
}
