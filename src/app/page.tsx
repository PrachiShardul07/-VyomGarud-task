import Hero from "../components/Hero";
import About from "../components/About";
import Highlights from "../components/Highlights";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  return (
    <main>

      <Hero />
      <About />

      <section id="capabilities" className="py-12">
        <div className="container mx-auto px-6 lg:px-20">
          <h3 className="text-xl font-semibold mb-6">Capabilities & Products</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <ProductCard
              title="Endurance UAS"
              desc="Long-range endurance platforms for surveillance and logistics."
              bullets={['>8 hr flight', 'secure datalink', 'rugged airframe']}
            />
            <ProductCard
              title="Autonomy Stack"
              desc="Onboard autonomy for path planning & obstacle avoidance."
              bullets={['Edge compute', 'ML navigation']}
            />
            <ProductCard
              title="Payloads & Integration"
              desc="Modular payload bay and secure API integration."
              bullets={['EO/IR sensors', 'Custom payloads']}
            />
          </div>
        </div>
      </section>

      <Highlights />
      <Footer />
    </main>
  );
}
