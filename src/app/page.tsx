// SSR: Landing page — server component (Triggering fresh deployment)
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Partners from "@/components/landing/Partners";
import Features from "@/components/landing/Features";
import Pricing from "@/components/landing/Pricing";
import HowItWorks from "@/components/landing/HowItWorks";
import Testimonials from "@/components/landing/Testimonials";
import LearningTracks from "@/components/landing/LearningTracks";
import CertificateProgram from "@/components/landing/CertificateProgram";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";

export const metadata = {
  title: "EloyBrain — Innovative Learning Platform",
  description:
    "Innovate, Educate, Elevate with AI. Structured day-wise AI learning with quiz-gated progress.",
};

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="bg-eb-dark">
        <Hero />
        <Stats />
        <Partners />
        <Features />
        <Pricing />
        <HowItWorks />
        <CertificateProgram />
        <Testimonials />
        <LearningTracks />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
