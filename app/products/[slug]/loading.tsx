import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="grid gap-8 py-12 lg:grid-cols-2">
      <div className="aspect-[3/4] bg-mist" />
      <div className="space-y-4">
        <div className="h-8 w-2/3 bg-mist" />
        <div className="h-4 w-24 bg-mist" />
        <div className="h-20 bg-mist" />
        <div className="h-11 w-full bg-mist" />
      </div>
    </Container>
  );
}
