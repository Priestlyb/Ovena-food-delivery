import 'react'
import "./WorkWithUs.css"
import DeliveryMan from '../../assets/DeliveryMan.svg';
import SmartPhoneAd from '../../assets/SmartPhoneAd.svg';
import CoffeeStore from '../../assets/Restuarant.svg';

function WorkWithUs() {
  return (
    <div className="work_with_us">
      <div className='work_with_us_item first_child'>
        <img src={DeliveryMan} alt="DeliveryMan" />
        <h2>Ride and earn</h2>
        <p>Earn money on your own schedule. As a delivery driver, you can sign up in minutes.</p>
        <a href="https://one.exnesstrack.org/a/wkhqiqviry">Start Earning →</a>
      </div>
      <div className='work_with_us_item'>
        <img src={CoffeeStore} alt="DeliveryMan" />
        <h2>Start Your Business</h2>
        <p>Gain new customers and grow your business—your first 30 days are commission-free.</p>
        <a href="https://one.exnesstrack.org/a/wkhqiqviry">Sign up for Ovena →</a>
      </div>
      <div className='work_with_us_item'>
        <img src={SmartPhoneAd} alt="FoodDelivery" />
        <h2>Delicious, delivered effortlessly</h2>
        <p>Ready for a new challenge? We're looking for ambitious, collaborative team players to join our team.</p>
        <a href="https://one.exnesstrack.org/a/wkhqiqviry">Get the app →</a>
      </div>
    </div>
  )
}

export default WorkWithUs
