import { useLenis } from "./lib/useLenis";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { ServicesCarousel } from "./components/ServicesCarousel";
import { ClientCases } from "./components/ClientCases";
import { Metrics } from "./components/Metrics";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

/**
 * v3_apple — premium product-page treatment for Digital Movement UK.
 * Sections alternate between two surfaces:
 *   - dark  (#1B0E2E plum) — Hero, ClientCases, Contact, Footer
 *   - light (#fbfbfd)      — ServicesCarousel, Metrics
 * The Nav swaps glass treatment based on which surface is behind it.
 */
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
        <Contact />
      </main>
      <Footer />
    </>
  );
}
