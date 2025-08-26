import React, { useState, useEffect } from 'react';
import logo from '../../assets/Logo.svg';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showNavbar, setShowNavbar] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 250) {
                setShowNavbar(true);
            } else {
                setShowNavbar(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`navbar ${showNavbar ? 'visible' : 'hidden'}`}>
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
                    <li className="nav-icon">
                        <a href="https://one.exnesstrack.org/a/wkhqiqviry" target='blank' className="nav-linkLogin active">Login
                        </a>
                    </li>
                    <li className="nav-icon">
                        <a href="https://one.exnesstrack.org/a/wkhqiqviry" target='blank' className="nav-linkOpen_App active">Open App
                        </a>
                    </li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;
