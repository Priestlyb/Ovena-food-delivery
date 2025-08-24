import 'react'
import "./WorkWithUs.css"
import DeliveryMan from '../../assets/DeliveryMan.svg';
import CoffeeStore from '../../assets/CoffeeStore.svg';
import FoodDelivery from '../../assets/FoodDelivery.png';

function WorkWithUs() {
  return (
    <div className="work_with_us">
      <div className='work_with_us_item first_child'>
        <img src={DeliveryMan} alt="DeliveryMan" />
        <h2>Ride and earn</h2>
        <p>Deliver with Ovena for the freedom to be your boss and competitive earnings on your schedule.</p>
      </div>
      <div className='work_with_us_item'>
        <img src={CoffeeStore} alt="DeliveryMan" />
        <h2>Start Your Business</h2>
        <p>Grow your business and gain new customers—your first 30 days are commission-free.</p>
      </div>
      <div className='work_with_us_item'>
        <img src={FoodDelivery} alt="FoodDelivery" />
        <h2>Delicious, delivered effortlessly</h2>
        <p>Looking for a new challenge? If you're an ambitious and collaborative team player, we'd love to hear from you!</p>
      </div>
    </div>
  )
}

export default WorkWithUs
