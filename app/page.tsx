import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { FeaturedProjects } from "@/components/featured-projects";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Sidebar } from "@/components/sidebar";

export default function Home() {
  return (
    <div className="layout">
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
