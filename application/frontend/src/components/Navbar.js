import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './LanguageSwitcher';
import './Navbar.css';

function Navbar() {
    const {t} = useTranslation();
    const sampleZipcodes = ['94132', '10001', '60614', '30301', '75201'];
    const [zipcode, setZipcode] = useState('');
    const [stores, setStores] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [error, setError] = useState('');  
    const dropdownRef = useRef(null);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();

    // Check auth status
    useEffect(() => {
        const userId = localStorage.getItem('userId');
        setIsLoggedIn(!!userId);
    }, []);

    const handleSignOut = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userId');
        setIsLoggedIn(false);
        navigate('/');
    };

    const isValidZip = (zip) => /^\d{5}$/.test(zip); 

    const handleSearch = async () => {
        if (!isValidZip(zipcode)) {
            setError(`Invalid ZIP code. Try these: ${sampleZipcodes.join(', ')}`);
            setStores([]);
            setShowDropdown(false);
            return;
        }

        setError('');
        setIsSearching(true);
        try {
            const geocodeResponse = await fetch(`https://grocgenie.duckdns.org/api/geocodeNotLoggedIn?zip_code=${zipcode}`);
            if (!geocodeResponse.ok) throw new Error('Geocoding failed');
            const coordinates = await geocodeResponse.json();
            
            const storeResponse = await fetch(`https://grocgenie.duckdns.org/api/storeSearchNotLoggedIn?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}`);
            if (!storeResponse.ok) throw new Error('Store search failed');
            const data = await storeResponse.json();
            
            const sortedStores = data.stores.sort((a, b) => b.rating - a.rating);
            setStores(sortedStores);
            setShowDropdown(true);
        } catch (error) {
            console.error('Error:', error);
            setError("Failed to fetch stores. Please try again.");
            setStores([]);
            setShowDropdown(false);
        } finally {
            setIsSearching(false);
        }
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div>
            <nav className="navbar navbar-expand-lg bg-body-tertiary custom-navbar">
                <div className="container-fluid">
                    <Link className="navbar-brand" to={isLoggedIn ? "/dashboard" : "/"}>GroceryGenie</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link" to="/features">{t('Navbar.features')}</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">{t('Navbar.contact')}</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/aboutus">{t('Navbar.aboutUs')}</Link>
                            </li>
                        </ul>

                        <ul className="navbar-nav">
                            {isLoggedIn ? (
                                <button 
                                    className="nav-link me-3 btn btn-link" 
                                    onClick={handleSignOut}
                                    style={{ border: 'none', background: 'none', cursor: 'pointer' }}
                                >
                                    {t('Navbar.signOut')}
                                </button>
                            ) : (
                                <Link className="nav-link me-3" to="/login">{t('Navbar.signIn')}</Link>
                            )}
                        </ul>
                        <div className="p-2">
                            <LanguageSwitcher />
                        </div>
                        <div className="d-flex position-relative">
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder={t('Navbar.placeholder')}
                                value={zipcode}
                                onChange={(e) => {
                                    setZipcode(e.target.value);
                                    setError('');
                                }}
                                maxLength="5"
                            />
                            <button 
                                className="btn btn-outline-success" 
                                onClick={handleSearch} 
                                type="button"
                                disabled={isSearching}
                            >
                                {isSearching ? 'Searching...' : 'Search'}
                            </button>
                            
                            {showDropdown && stores.length > 0 && (
                                <div ref={dropdownRef} className="stores-dropdown">
                                    {stores.map((store, index) => (
                                        <div key={index} className="store-item">
                                            <div className="store-header">
                                                <strong>{store.name}</strong>
                                                <span className="store-rating">Rating: {store.rating}⭐</span>
                                            </div>
                                            <small className="store-address">{store.address}</small>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {isSearching && (
                <div className="text-center mt-3">
                    <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Searching for stores...</span>
                    </div>
                </div>
            )}

            {error && (
                <div className="container mt-3">
                    <div className="alert alert-danger" role="alert">
                        {error}
                    </div>
                </div>
            )}
        </div>
    );
}

export default Navbar;