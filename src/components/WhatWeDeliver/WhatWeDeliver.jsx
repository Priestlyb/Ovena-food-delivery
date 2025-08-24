    import 'react'
    import "./WhatWeDeliver.css"
    import Burger from "../../assets/Burger.png"
    import Groceries from "../../assets/Groceries.png"
    import DrinkAndSnacks from "../../assets/DrinkAndSnacks.png"
    import Lightning from "../../assets/Lightning.svg"
    import Star from "../../assets/Star.svg"
    import Essentials from "../../assets/Essentials.png"
    import MoneyBag from "../../assets/MoneyBag.svg"
    import DeliveredGroceries from "../../assets/delivered-groceries.png"
    import FastDelievery from "../../assets/FastDelievery.svg"
    import Choose from "../../assets/Choose.png"
    import Promotions from "../../assets/Promotion.svg"
    
    function WhatWeDeliver() {
      return (
        <div className='whatWeDeliver_container'>

          <div className='whatWeDeliver'>
            <h2>More than just food.</h2>
            <div className="whatWeDeliver_items">
                <div className='whatWeDeliver_item'>
                    <img src={Burger} alt="product" />
                    <p>Food</p>
                </div>
                <div className='whatWeDeliver_item'>
                    <img src={Groceries} alt="product" />
                    <p>Groceries</p>
                </div>
                <div className='whatWeDeliver_item'>
                    <img src={DrinkAndSnacks} alt="product" />
                    <p>Drink & Snacks</p>
                </div>
                <div className='whatWeDeliver_item'>
                    <img src={Essentials} alt="product" />
                    <p>Essentials</p>
                </div>
            </div>
          </div>

          <div className='SimpleFastReliable_section'>

            <h2 className='SimpleFastReliable_sectionHeading'>Simple, Fast, Reliable.</h2>

            <div className='SimpleFastReliable_container'>

              <div className='SimpleFastReliable'>
                <img src={Choose} alt="" />
                <div>
                  <h3>Choose</h3>
                  <p>Select your restaurant</p>
                </div>
              </div>

              <div className='SimpleFastReliable'>
                <img src={DeliveredGroceries} alt="" />
                <div>
                  <h3>Order</h3>
                  <p>Place an order in a few clicks</p>
                </div>
              </div>

              <div className='SimpleFastReliable'>
                <img src={FastDelievery} alt="" />
                <div>
                  <h3>Delivered</h3>
                  <p>Get your order delivered fast to your doorstep</p>
                </div>
              </div>

            </div>

          </div>

          <div className='WhyOvena_section'>

            <div className='WhyOvena_container'>
              <h2>Why Ovena?</h2>
              <span>
                <img className='whyOvena_image' src={Lightning} alt="" />
                <p>Fast Local Delivery</p>
              </span>
              <span>
                <img className='whyOvena_image' src={MoneyBag} alt="" />
                <p>Affordable Prices</p>
              </span>
              <span>
                <img className='whyOvena_image' src={Star} alt="" />
                <p>Trusted by Customers</p>
              </span>
            </div>

            <div className='promo_section'>
              <span>
                <img className='promo_image' src={Promotions} alt="" />
                <h2>Promotions!!!</h2>
              </span>
              <h3>Free delivery for <br /> first-time Customers.</h3>
              <a href="#">Order Now</a>
            </div>

          </div>

        </div>
      )
    }
    
    export default WhatWeDeliver
    