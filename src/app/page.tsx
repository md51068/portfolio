import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import WeekProgramme from "@/components/WeekProgramme";
import Clubs from "@/components/Clubs";
import Moodboard from "@/components/Moodboard";
import Shop from "@/components/Shop";
import Journal from "@/components/Journal";
import Letter from "@/components/Letter";
import Membership from "@/components/Membership";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-oxblood block">
      <Navbar />
      <Hero />
      <Manifesto />
      <WeekProgramme />
      <Clubs />
      <Moodboard />
      <Shop />
      <Journal />
      <Letter />
      <Membership />
      <Faq />
      <Contact />
      <Footer />
    </main>
  );
}
