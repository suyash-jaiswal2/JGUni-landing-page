import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import ExploreAmbition from '@/components/ExploreAmbition';
import Research from '@/components/Research';
import StudentStories from '@/components/StudentStories';
import Placements from '@/components/Placements';
import AdmissionsCTA from '@/components/AdmissionsCTA';
import Footer from '@/components/Footer';
import AIGuide from '@/components/AIGuide';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <ExploreAmbition />
      <Research />
      <StudentStories />
      <Placements />
      <AdmissionsCTA />
      <Footer />
      <AIGuide />
    </main>
  );
}