import 'react'
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Featured from './components/Featured/Featured'
import OvenaOffer from './components/OvenaOffer/OvenaOffer'
import Footer from './components/Footer/Footer'
import ProductPromo from './components/ProductPromo/ProductPromo'
import JobPromo from './components/JobPromo/JobPromo'
import WorkWithUs from './components/WorkWithUs/WorkWithUs'

function App() {

  return (
    <>
    <Navbar />
    <Featured />
    <WorkWithUs />
    <ProductPromo />
    <OvenaOffer />
    <JobPromo />
    <Footer />
    </>
  )
}

export default App
