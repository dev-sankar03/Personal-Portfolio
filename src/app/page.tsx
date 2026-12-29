import { Hero } from "@/components/sections/hero";
import { Capabilities } from "@/components/sections/capabilities";
import { FeaturedWork } from "@/components/sections/featured-work";
import { Experience } from "@/components/sections/experience";
import { Recognition } from "@/components/sections/recognition";
import { AboutPreview } from "@/components/sections/about-preview";
import { ContactCta } from "@/components/sections/contact-cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Capabilities />
      <FeaturedWork />
      <Experience />
      <Recognition />
      <AboutPreview />
      <ContactCta />
    </>
  );
}
