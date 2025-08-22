import 'react'
import "./ProductPromo.css"
import DogSupplies from "../../assets/dog_supplies.jpeg"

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
            <img src={DogSupplies} alt="product-img" />
            <h2>What your pets need, and want</h2>
            <p>Finally, something cat people and dog people agree on — pet supplies delivery. Shop pet food, chew toys, and even costumes.</p>
            <a href="" className='product-promo__link'>Get Pet Supplies</a>
        </div>
        <div>
            <img src={DogSupplies} alt="product-img" />
            <h2>What your pets need, and want</h2>
            <p>Finally, something cat people and dog people agree on — pet supplies delivery. Shop pet food, chew toys, and even costumes.</p>
            <a href="" className='product-promo__link'>Get Pet Supplies</a>
        </div>
        <div>
            <img src={DogSupplies} alt="product-img" />
            <h2>What your pets need, and want</h2>
            <p>Finally, something cat people and dog people agree on — pet supplies delivery. Shop pet food, chew toys, and even costumes.</p>
            <a href="" className='product-promo__link'>Get Pet Supplies</a>
        </div>
      </div>
    </div>
  )
}

export default ProductPromo
