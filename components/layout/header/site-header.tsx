"use client";

import { BrandLogo } from "@/components/shared/brand-logo";
import { Container } from "@/components/shared/container";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { BdTopRibbon } from "@/components/layout/header/bd-top-ribbon";
import { HeaderNavLinks } from "@/components/layout/header/header-nav-links";
import { HeaderActions } from "@/components/layout/header/header-actions";

export function SiteHeader() {
  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 w-full overflow-x-clip bg-background/85 backdrop-blur-xl">
        <BdTopRibbon />
        <Container className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          <BrandLogo />
          <HeaderNavLinks />
          <HeaderActions />
        </Container>
      </header>
    </>
  );
}
