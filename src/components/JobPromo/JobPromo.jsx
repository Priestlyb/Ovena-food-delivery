import 'react'
import './JobPromo.css'
import DeliveryManAds from "../../assets/DeliveryManAds.webp"
import growBusiness from "../../assets/DeliciousFood.webp"

function JobPromo() {
  return (
    <div className='job_promo'>

      <h1 className='job_promo_title'>Creating a partnership that unlocks growth for both riders and businesses.</h1>

      <div className='job_promo_contents'>

        <div data-aos="fade-up"
          data-aos-duration="2000" className='job_promo_content'>
          <div className='job_promo_content_text'>
            <h4>Get paid to sign up with Ovena.</h4>
            <p>Deliver with Nigeria's #1 food and drink app. Make money and be your own boss, working on your schedule. Sign up in just minutes.</p>
            <a href="/">Become a Rider</a>
          </div>
          <img className='job_promo_content_image' src={DeliveryManAds} alt="DeliveryManAds" />
        </div>

        <div data-aos="fade-bottom"
          data-aos-duration="4000" className='job_promo_content'>
          <img className='job_promo_content_image' src={growBusiness} alt="" />
          <div className='job_promo_content_text'>
            <h4>Grow your business with Ovena</h4>
            <p>Businesses big and small partner with Ovena to grow their customer base, increase order volume, and boost sales.</p>
            <a href="/">Become a Partner</a>
          </div>
        </div>

      </div>

      <div className='job_promo_heading'>
        <div className='job_promo_overlay'></div>
        <div className='job_promo_heading_text'>
          <h1>Order groceries and convenience essentials.</h1>
          <h3>Get groceries, exactly how you want.</h3>
          <p>Fill your cart with fresh produce, frozen entrees, and deli favorites without leaving home.</p>
          <a data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0" href='/'>Shop Groceries</a>
        </div>
      </div>
    </div>
  )
}

export default JobPromo
