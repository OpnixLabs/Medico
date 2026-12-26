import { ArrowLeft02Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import Link from "next/link";
import { Footer } from "@/modules/Home/Components/Footer";
import { Navbar } from "@/modules/Home/Components/Navbar";
import { CapsuleSvg } from "@/modules/Home/Folds/HeroSection/MedicalSvgs";
import { BrandButton, DescriptionText, Section } from "@/shared";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
      <Navbar />
      <main className="flex flex-1 flex-col">
        <Section
          padding="compact"
          className="flex flex-1 flex-col items-center justify-center text-center"
        >
          <CapsuleSvg className="mb-4 size-16 text-primary/70" />

          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Error 404
          </p>
          <h1 className="mt-3 text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
            Page not found
          </h1>
          <DescriptionText className="mx-auto mt-4 max-w-md text-sm sm:text-base">
            The page you are looking for doesn&apos;t exist or may have been
            moved. You can return home or verify our drug licenses directly.
          </DescriptionText>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/">
              <BrandButton className="h-10 px-5 text-sm">
                <HugeiconsIcon
                  icon={ArrowLeft02Icon}
                  strokeWidth={2}
                  className="size-4"
                />
                <span>Back to Home</span>
              </BrandButton>
            </Link>

            <Link href="/#licenses">
              <BrandButton variant="outline" className="h-10 px-5 text-sm">
                <HugeiconsIcon
                  icon={Shield01Icon}
                  strokeWidth={2}
                  className="size-4 text-primary"
                />
                <span>View Licenses</span>
              </BrandButton>
            </Link>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
