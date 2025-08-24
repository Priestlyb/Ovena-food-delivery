import React, { useState } from 'react';
import logo from '../../assets/Logo.svg';
import GooglePlay from '../../assets/google-play.png';
import AppleStore from '../../assets/apple-store.png';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className="navbar">
            <a href="/" className="navbar-brand">
                <img src={logo} alt="Logo" />
            </a>
            <button
                className="navbar-toggler"
                aria-controls="navbar-menu"
                aria-expanded={isOpen}
                aria-label="Toggle navigation"
                onClick={toggleMenu}
            >
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className={`navbar-menu ${isOpen ? 'is-open' : ''}`} id="navbar-menu">
                <ul className="navbar-nav">
                    <li className="nav-item"><a href="#" className="nav-link active">Home
                    </a></li>
                    <li className="nav-item"><a href="#" className="nav-link active">Restaurants
                    </a></li>
                    <li className="nav-item"><a href="#" className="nav-link active"> Order Now
                    </a></li>
                    <li className="nav-icon"><a href="https://one.exnesstrack.org/a/wkhqiqviry" target='blank' className="nav-link active">
                        <img src={GooglePlay} alt="Logo" className="GooglePlay-logo" /> Google Play
                    </a></li>
                    <li className="nav-icon"><a href="https://one.exnesstrack.org/a/wkhqiqviry" target='blank' className="nav-link active">
                        <img src={AppleStore} alt="Logo" className="GooglePlay-logo" /> App Store
                    </a></li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;