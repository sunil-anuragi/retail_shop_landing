import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Demo } from '@/components/sections/Demo';
import { Features } from '@/components/sections/Features';
import { Gst } from '@/components/sections/Gst';
import { Hero } from '@/components/sections/Hero';
import { More } from '@/components/sections/More';
import { Offline } from '@/components/sections/Offline';
import { Questions } from '@/components/sections/Questions';
import { Staff } from '@/components/sections/Staff';

// Rebuilt at most once a day, which keeps the year in the footer current.
export const revalidate = 86400;

export default function HomePage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Features />
        <More />
        <Offline />
        <Gst />
        <Staff />
        <Questions />
        <Demo />
      </main>
      <Footer />
    </>
  );
}
