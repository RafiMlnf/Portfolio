import Header from "@/sections/header/Header";
import Hero from "@/sections/hero/Hero";
import Profile from "@/sections/profile/Profile";
import Experiences from "@/sections/experiences/Experiences";
import Skills from "@/sections/skills/Skills";
import Projects from "@/sections/projects/Projects";
import Footer from "@/sections/footer/Footer";
import ScribbleLine from "@/components/ScribbleLine";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative w-full">
        {/* Sticky Hero section: tetap di posisinya saat scroll awal */}
        <Hero />

        {/* Layered Content Sheet: Container yang meluncur naik dari bawah menutupi Hero & Header */}
        <div className="relative z-20 w-full bg-[var(--background)] border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 overflow-hidden transition-colors duration-300">
          <Profile />

          {/* Area Continuous Mulai dari Experience hingga Paling Bawah (Footer) */}
          <div className="relative w-full">
            {/* Animasi Garis Scribble Meliuk-liuk Kontinu di Sisi Kiri */}
            <ScribbleLine />

            <Experiences />
            <Skills />
            <Projects />
            <Footer />
          </div>
        </div>
      </main>
    </>
  );
}

