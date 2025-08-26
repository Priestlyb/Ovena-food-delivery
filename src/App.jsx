import 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ProductPromo from './components/ProductPromo/ProductPromo'
import JobPromo from './components/JobPromo/JobPromo'
import WorkWithUs from './components/WorkWithUs/WorkWithUs'
import StatsSection from './components/CountUpStat/StatsSection'
import BottomToTop from './components/BottomToTop/BottomToTop'
import HeroSection from './components/HeroSection/HeroSection'

function App() {

  return (
    <>
    <Navbar />
    <HeroSection />
    <WorkWithUs />
    <JobPromo />
    <ProductPromo />
    <StatsSection />
    <BottomToTop />
    <Footer />
    </>
  )
}

export default App
