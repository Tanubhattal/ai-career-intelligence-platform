import Head from 'next/head';
import Navbar from '../components/layout/Navbar';
import Hero from '../components/sections/Hero';
import AIRecommendationWidget from '../components/sections/AIRecommendationWidget';
import FeaturesGrid from '../components/sections/FeaturesGrid';
import PricingSection from '../components/sections/PricingSection';
import AboutSection from '../components/sections/AboutSection';
import ContactSection from '../components/sections/ContactSection';
import Footer from '../components/layout/Footer';

export default function LandingPage() {
  return (
    <>
      <Head>
        <title>MindSeren AI – Enterprise AI Mental Wellness Platform</title>
        <meta name="description" content="AI-powered mental wellness platform for personalized recommendations, mood tracking, journaling, meditation, and AI conversations." />
      </Head>

      <div className="min-h-screen flex flex-col selection:bg-teal-500 selection:text-white">
        <Navbar />

        <main className="flex-1">
          <Hero />
          <AIRecommendationWidget />
          <FeaturesGrid />
          <PricingSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
