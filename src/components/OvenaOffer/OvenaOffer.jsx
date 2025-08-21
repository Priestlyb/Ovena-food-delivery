import 'react'
import "./OvenaOffer.css"
import Restuarant from "../../assets/Restuarant.png"
import DeliveredGroceries from "../../assets/delivered-groceries.png"
import FastDelievery from "../../assets/fast_delievery.svg"

function OvenaOffer() {
  return (
    <div className='OvenaOffer'>
      <div className='OvenaOffer__containerone'>
        <h2>Local delivery solutions</h2>
        <p>We deliver anything <br /> Get 20% off on your first order!</p>
      </div>
      <div className='OvenaOffer__containertwo'>
        <div className='Ovena_offer'>
          <img className='Ovena_offer_img' src={FastDelievery} alt='resturant' />
          <h2>Speed up your life</h2>
          <p>we'll get it there fast, so you can get back to what matters most.</p>
        </div>
        <div className='Ovena_offer'>
          <img className='Ovena_offer_img' src={Restuarant} alt='resturant' />
          <h2>Discover Our City's Culinary Gems</h2>
          <p>Indulge in a culinary journey through our city's top restaurants, where every bite tells a story. From innovative fine dining to cozy neighborhood gems, discover your next favorite meal.</p>
        </div>
        <div className='Ovena_offer'>
          <img className='Ovena_offer_img' src={DeliveredGroceries} alt='resturant' />
          <h2>Fresh groceries, delivered to your door. And so much more.</h2>
          <p>From farm-fresh produce to household essentials, get everything you need, hassle-free.</p>
        </div>
      </div>
    </div>
  )
}

export default OvenaOffer
