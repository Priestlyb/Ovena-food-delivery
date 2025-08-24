import 'react'
import "./ProductPromo.css"
import DogSupplies from "../../assets/dog_supplies.jpeg"
import BeautyAndEssentials from "../../assets/BeautyAndEssentials.jpg"
import MIniBar from "../../assets/MiniBar.jpg"

function ProductPromo() {
  return (
    <div className="product-promo">
      <div>
        <h2>Taking the hassle out of your to-dos and gift-giving</h2>
        <p>Check out our latest offers!</p>
      </div>
      <div className='product-promo__items'>
        <div>
            <img src={DogSupplies} alt="product-img" />
            <h2>What your pets need, and want</h2>
            <p>Finally, something cat people and dog people agree on — pet supplies delivery. Shop pet food, chew toys, and even costumes.</p>
            <a href="" className='product-promo__link'>Get Pet Supplies</a>
        </div>
        <div>
            <img src={BeautyAndEssentials} alt="product-img" />
            <h2>Beauty essentials from top brands</h2>
            <p>Get all your beauty and self-care needs delivered at home or on-the-go</p>
            <a href="" className='product-promo__link'>Shop beauty</a>
        </div>
        <div>
            <img src={MIniBar} alt="product-img" />
            <h2>Restock the minibar</h2>
            <p>Hosting a get-together or need or need a special cocktail ingredient? Get liquor, beer, mixers, champagne and wine delivered fast.</p>
            <a href="" className='product-promo__link'>Shop Alcohol</a>
            <p>*Must be 21+. Enjoy responsibly.</p>
        </div>
        <div>
            <img src={MIniBar} alt="product-img" />
            <h2>Flowers for any occasion</h2>
            <p>Shop hand-picked and thoughtfully-arranged blooms from florists near you.</p>
            <a href="" className='product-promo__link'>Send Flowers</a>
        </div>
      </div>
    </div>
  )
}

export default ProductPromo
