/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Analytics } from '@vercel/analytics/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Biography } from './components/Biography';
import { Timeline } from './components/Timeline';
import { Filmography } from './components/Filmography';
import { UpcomingProjects } from './components/UpcomingProjects';
import { Awards } from './components/Awards';
import { Interviews } from './components/Interviews';
import { Philanthropy } from './components/Philanthropy';
import { Gallery } from './components/Gallery';
import { NewsAndCommunity } from './components/NewsAndCommunity';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500/30">
      <Navbar />
      <main>
        <Hero />
        <Biography />
        <Timeline />
        <Filmography />
        <UpcomingProjects />
        <Awards />
        <Interviews />
        <Philanthropy />
        <Gallery />
        <NewsAndCommunity />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
