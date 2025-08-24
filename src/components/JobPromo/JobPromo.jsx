import 'react'
import './JobPromo.css'
import pickupStation from "../../assets/pickupStation.png"
import growBusiness from "../../assets/growBusiness.jpg"

function JobPromo() {
  return (
    <div className='job_promo'>

      <div className='job_promo_contents'>

        <div className='job_promo_content'>
          <div className='job_promo_content_text'>
            <h4>Sign up to Over and get paid</h4>
            <p>Deliver with the #1 Food and Drink App in the NIgeria. As a delivery driver, you'll make money and work on your schedule. Sign up in minutes.</p>
            <a href="/">Become a Rider</a>
          </div>
          <div className='job_promo_content_image'>
            <img src={pickupStation} alt="" />
          </div>
        </div>

        <div className='job_promo_content'>
          <div className='job_promo_content_image'>
            <img src={growBusiness} alt="" />
          </div>
          <div className='job_promo_content_text'>
            <h4>Grow your business with Ovena</h4>
            <p>Businesses large and small partner with Ovena to reach new customers, increase order volume, and drive more sales.</p>
            <a href="/">Become a Partner</a>
          </div>
        </div>

      </div>
      
      <div className='job_promo_heading'>
        <div className='job_promo_overlay'></div>
        <div className='job_promo_heading_text'>
          <h2>Get grocery and convenience store essentials</h2>
          <h1>Grocery delivery, exactly how you want it.</h1>
          <p>Shop from home and fill your cart with fresh produce, frozen entrees, deli delights and more.</p>
          <a>Shop Groceries</a>
        </div>
      </div>
    </div>
  )
}

export default JobPromo
