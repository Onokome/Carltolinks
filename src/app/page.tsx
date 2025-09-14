import Footer from "./components/Footer";
import Gallery from "./components/Gallery";
import GenerateGrid from "./components/GenerateGrid";
import Header from "./components/Header";
import HeroCarousel from "./components/HeroCarousel";

export default function Home() {
  return (
    <div>
      <Header />
      <main>
        <HeroCarousel />
        <GenerateGrid />
        <Gallery />
      </main>
      <Footer />
    </div>
  );
}
