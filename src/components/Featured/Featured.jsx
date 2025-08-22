import 'react'
import './Featured.css'
import redChefonachair from '../../assets/redChef-on-a-chair.png'

function Featured() {
  return (
    <>
    <div className="featured">
      <div className='featured_image'>
        <img src={redChefonachair} alt='redChefonachair' />
      </div>
      <div className='featured_text'>
        <h1>Food and More?<br /> Delivered!</h1>
        <h5>First-time customers get free delivery.</h5>
      </div>
    </div>
    </>
  )
}

export default Featured
