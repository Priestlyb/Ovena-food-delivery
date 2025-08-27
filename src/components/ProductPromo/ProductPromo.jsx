import 'react'
import "./ProductPromo.css"
import DogSupplies from "../../assets/DogSupplies.svg"
import BeautyAndEssentials from "../../assets/BeautyAndEssentials.jpg"
import MiniBar from "../../assets/MiniBar.svg"
import OfferingFlowers from "../../assets/OfferingFlowers.svg"
import DeliveryManAds from "../../assets/FoodDelivery.png"

function ProductPromo() {
  return (
    <div className="product-promo">
      <div className='ShopNow'>
        <div className='ShopNow_text'>
          <h1>We bring convenience stores to your doorstep.</h1>
          <p>Get snacks, household goods, candy, and vitamins — all delivered to you in under an hour.</p>
          <a href="/">Shop Now</a>
        </div>
        <img data-aos="fade-left"
          data-aos-offset="500"
          data-aos-duration="1000" className='ShopNow_image' src={DeliveryManAds} alt="" />
      </div>
      <div>
        <h2>Taking the hassle out of your to-dos and gift-giving</h2>
        <p>Check out our latest offers!</p>
      </div>
      <div className='product-promo__items'>
        <div>
          <img data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0" className='product-promo__image' src={DogSupplies} alt="product-img" />
          <h2>What your pets need, and want</h2>
          <p>Finally, something cat people and dog people agree on — pet supplies delivery. Shop pet food, chew toys, and even costumes.</p>
          <a href="" className='product-promo__link'>Get Pet Supplies</a>
        </div>
        <div>
          <img data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0" className='product-promo__image' src={BeautyAndEssentials} alt="product-img" />
          <h2>Discover top beauty brands and their essentials.</h2>
          <p>Have your beauty and self-care favorites delivered straight to you, wherever you are.</p>
          <a href="" className='product-promo__link'>Shop beauty</a>
        </div>
        <div>
          <img data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0" className='product-promo__image' src={MiniBar} alt="product-img" />
          <h2>Need a minibar restock?</h2>
          <p>Need drinks for your party? Get beer, wine, and spirits delivered quickly right to your door.</p>
          <a href="" className='product-promo__link'>Shop Alcohol</a>
          <p>*Must be 21+. Enjoy responsibly.</p>
        </div>
        <div>
          <img data-aos="fade-zoom-in"
            data-aos-easing="ease-in-back"
            data-aos-delay="300"
            data-aos-offset="0" className='product-promo__image' src={OfferingFlowers} alt="product-img" />
          <h2>Get flowers for any occasion.</h2>
          <p>Order thoughtfully arranged flowers and fresh blooms from florists near you.</p>
          <a href="" className='product-promo__link'>Send Flowers</a>
        </div>
      </div>
    </div>
  )
}

export default ProductPromo
