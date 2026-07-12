import CornerNav from "../components/CornerNav";
import Hero from "../sections/Hero";
import About from "../sections/About";
import Work from "../sections/Work";
import Approach from "../sections/Approach";
import Reviews from "../sections/Reviews";
import Footer from "../sections/Footer";

export default function Home() {
  return (
    <>
      <CornerNav />
      <main>
        <Hero />
        <About />
        <Work />
        <Approach />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}
