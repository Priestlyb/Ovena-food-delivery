import { useEffect } from "react";
import "./App.css";
import Aos from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import ProductPromo from "./components/ProductPromo/ProductPromo";
import JobPromo from "./components/JobPromo/JobPromo";
import WorkWithUs from "./components/WorkWithUs/WorkWithUs";
import StatsSection from "./components/CountUpStat/StatsSection";
import BottomToTop from "./components/BottomToTop/BottomToTop";
import HeroSection from "./components/HeroSection/HeroSection";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";

function App() {
  useEffect(() => {
    Aos.init({
      duration: 900,
      delay: 100,
    });
  }, []);

  const isPrivacyPolicy = window.location.pathname === "/privacy-policy";

  return (
    <>
      <Navbar />

      {isPrivacyPolicy ? (
        <PrivacyPolicy />
      ) : (
        <>
          <HeroSection />
          <WorkWithUs />
          <JobPromo />
          <ProductPromo />
          <StatsSection />
          <BottomToTop />
        </>
      )}

      <Footer />
    </>
  );
}

export default App;
