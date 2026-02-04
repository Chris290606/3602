import { Navbar } from "@/components/shared/Navbar";
import { Hero } from "@/components/hero/Hero";
import { InfiniteTicker } from "@/components/shared/InfiniteTicker";
import { DisciplinesGlobe } from "@/components/features/DisciplinesGlobe";
import { ProblemSolution } from "@/components/features/ProblemSolution";
import { ForWho } from "@/components/features/ForWho";
import { CourseOutcomes } from "@/components/features/CourseOutcomes";
import { CourseFormat } from "@/components/features/CourseFormat";
import { ShowcaseGrid } from "@/components/features/ShowcaseGrid";
import { FeatureSection } from "@/components/features/FeatureSection";
import { Footer } from "@/components/shared/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center bg-[#050505]">
      <Navbar />
      <Hero />
      <InfiniteTicker />
      <DisciplinesGlobe />
      <ProblemSolution />
      <ForWho />
      <CourseOutcomes />
      <CourseFormat />
      <ShowcaseGrid />
      <FeatureSection />
      <Footer />
    </main>
  );
}
