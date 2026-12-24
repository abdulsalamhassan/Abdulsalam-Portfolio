import type { Metadata } from "next";
import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { FeaturedProjects } from "@/components/featured-projects";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { JsonLd } from "@/components/json-ld";
import { Sidebar } from "@/components/sidebar";
import { HOME_STRUCTURED_DATA } from "@/lib/structured-data";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <div className="layout">
      <JsonLd data={HOME_STRUCTURED_DATA} />
      <Sidebar />
      <main className="main-content">
        <Hero />
        <About />
        <FeaturedProjects />
        <Experience />
        <Education />
        <Contact />
        <Footer />
      </main>
    </div>
  );
}
