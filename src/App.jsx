import 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Featured from './components/Featured/Featured'
import Footer from './components/Footer/Footer'
import ProductPromo from './components/ProductPromo/ProductPromo'
import JobPromo from './components/JobPromo/JobPromo'
import WorkWithUs from './components/WorkWithUs/WorkWithUs'
import StatsSection from './components/CountUpStat/StatsSection'
import WhatWeDeliver from './components/WhatWeDeliver/WhatWeDeliver'
import BottomToTop from './components/BottomToTop/BottomToTop'

function App() {

  return (
    <>
    <Navbar />
    <Featured />
    <WhatWeDeliver />
    <StatsSection />
    <JobPromo />
    <WorkWithUs />
    <ProductPromo />
    <BottomToTop />
    <Footer />
    </>
  )
}

export default App
