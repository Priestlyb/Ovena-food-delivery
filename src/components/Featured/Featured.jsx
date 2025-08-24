import 'react'
import './Featured.css'
import redChefonachair from '../../assets/Rider.png'

function Featured() {
  return (
    <>
    <div className="featured">
      <div className='featured_text'>
        <h1>Hungry? <br /> Get Food, Grocerise <br /> & More Delivered <br /> Fast.</h1>
        <h5>First-time customers get free delivery.</h5>
        <div className='featured_text_links'>
          <a className="featured_text_link" href="">Order Now!</a>
          <a className="featured_text_link" href="">Browse Resturants</a>
        </div>
      </div>
      <div className='featured_image'>
        <img src={redChefonachair} alt='redChefonachair' />
      </div>
    </div>
    </>
  )
}

export default Featured
