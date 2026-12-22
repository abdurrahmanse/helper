import Link from "next/link";
import { Button } from "@/src/components/ui/button";
import { Container } from "@/src/components/shared/container";

export default function NotFound() {
  return (
    <Container className="py-28 text-center space-y-5">
      <p className="font-mono text-sm font-semibold text-accent">404</p>
      <h1 className="text-3xl font-bold sm:text-4xl">Page Not Found</h1>
      <p className="mx-auto max-w-md text-sm text-muted-foreground">
        The career guide or resource you are looking for does not exist or has
        moved.
      </p>
      <Button asChild>
        <Link href="/">Return to HELPER Home</Link>
      </Button>
    </Container>
  );
}
