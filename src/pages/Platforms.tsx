import Header from "@/components/layout/Header";
import Footer from "@/components/Footer";
import PlatformsSection from "@/components/sections/PlatformsSection";

export default function Platforms() {
  return (
    <div className="flagship-page">
      <Header />
      <main id="main-content" tabIndex={-1}>
        <PlatformsSection standalone />
      </main>
      <Footer />
    </div>
  );
}
