import { Container } from "@/components/ui/container";

export function CatalogSkeleton() {
  return (
    <Container className="py-10">
      <div className="h-4 w-40 bg-mist" />
      <div className="mt-6 h-10 w-64 bg-mist" />
      <div className="mt-8 grid gap-6 lg:grid-cols-[16rem_1fr]">
        <div className="hidden h-80 bg-mist lg:block" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="space-y-3">
              <div className="aspect-square bg-mist" />
              <div className="h-4 w-2/3 bg-mist" />
              <div className="h-4 w-1/3 bg-mist" />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}
