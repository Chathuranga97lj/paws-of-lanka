import { About } from "@/components/About";
import { GetInvolved } from "@/components/GetInvolved";
import { Hero } from "@/components/Hero";
import { HowItWorks } from "@/components/HowItWorks";
import { PetGallery } from "@/components/PetGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <PetGallery />
        <GetInvolved />
      </main>
      <SiteFooter />
    </>
  );
}
