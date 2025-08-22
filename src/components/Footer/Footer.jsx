import 'react'
import './Footer.css'
import GooglePlay from '../../assets/google-play.png';
import AppleStore from '../../assets/app_logo.png';
import OvenaIcon from '../../assets/ovena-icon.svg';

function Footer() {
    return (
        <div className='Footer'>
            <div className='Footer__logo'>
                <img src={OvenaIcon} alt="" />
            </div>
            <div className='Footer__content'>
                <div className='content'>
                    <h3>Let’s do it together</h3>
                    <p>Ovena Riders</p>
                    <p>Ovena for Partner</p>
                    <p>Ovena Business</p>
                </div>
                <div className='content'>
                    <h3>Follow us</h3>
                    <p>Instagram</p>
                    <p>Facebook</p>
                </div>
                <div className='content content_link'>
                    <a href="#" className="footer-link active">
                        <img src={GooglePlay} alt="Logo" className="GooglePlay-logo" /> Google Play
                    </a>
                    <a href="#" className="footer-link active">
                        <img src={AppleStore} alt="Logo" className="GooglePlay-logo" /> App Store
                    </a>
                </div>
            </div>
            <div className='Footer__rights'><p>&copy; 2025 Ovena Food Delivery. All rights reserved.</p></div>
        </div>
    )
}

export default Footer
