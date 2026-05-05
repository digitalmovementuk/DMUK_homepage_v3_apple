import { useLenis } from "./lib/useLenis";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { ServicesCarousel } from "./components/ServicesCarousel";
import { ClientCases } from "./components/ClientCases";
import { Metrics } from "./components/Metrics";
import { Reviews } from "./components/Reviews";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { StickyGoogleRatingBadge } from "./components/GoogleRatingBadge";
import { StickyCTA } from "./components/StickyCTA";
import { LeadCaptureModal } from "./components/LeadCaptureModal";

export default function App() {
  useLenis();
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <ServicesCarousel />
        <ClientCases />
        <Metrics />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <StickyGoogleRatingBadge />
      <StickyCTA />
      <LeadCaptureModal />
    </>
  );
}
