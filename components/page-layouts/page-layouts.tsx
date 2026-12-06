import { Sidebar } from "@/components/portfolio/sidebar";
import {
  Contact,
  Experience,
  Hero,
  Hki,
  Projects,
  Research,
  Skills,
} from "@/components/portfolio/sections";

export default function PortfolioLayout() {
  return (
    <div className="min-h-screen bg-[#F8F8F8] text-[#111111] md:flex">
      <Sidebar />
      <main className="mx-auto w-full max-w-[1400px] flex-1 px-5 pb-16 sm:px-8 md:px-8 lg:px-10 xl:px-14">
        <Hero />
        <Projects />
        <Research />
        <Hki />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
