import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
    // for invalid inputs
    const sampleZipcodes = ['94132', '10001', '60614', '30301', '75201'];
    const [zipcode, setZipcode] = useState('');
    const [stores, setStores] = useState([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const [error, setError] = useState('');  
    const dropdownRef = useRef(null);

    const isValidZip = (zip) => /^\d{5}$/.test(zip); 

    const handleSearch = async () => {
        console.log("handleSearch called with zipcode:", zipcode);
    
        if (!isValidZip(zipcode)) {
            setError(`It’s an invalid input. Here are 5 sample ZIP codes you can try: ${sampleZipcodes.join(', ')}`);
            setStores([]);
            setShowDropdown(false);
            return;
        }
    
        setError('');
        setIsSearching(true);
        try {
            const response = await fetch('http://localhost:8000/api/storeSearch');
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            const data = await response.json();
            console.log('Fetched stores:', data);
            const sortedStores = data.sort((a, b) => b.rating - a.rating);
            setStores(sortedStores);
            setShowDropdown(true);
        } catch (error) {
            console.error('Error fetching stores:', error);
            setStores([]);
            setShowDropdown(false);
            setError("Failed to fetch stores. Please try again.");
        }
        setIsSearching(false);
    };

    // Hide dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowDropdown(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className="navbar navbar-expand-lg bg-body-tertiary custom-navbar">
        <div className="container-fluid">
            <a className="navbar-brand" href="/">GroceryGenie</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                {/* <a className="nav-link active" aria-current="page" href="/">Home</a> */}
                <Link className="nav-link active" to="/">Home</Link>
                </li>
                <li className="nav-item">
                <Link className="nav-link" to="/features">Features</Link>

                </li>
                <li className="nav-item">
                <a className="nav-link" href="/">Contact</a>
                </li>
                <li className="nav-item">
                <a className="nav-link" href="/">About Us</a>
                </li>
            </ul>
            <form className="d-flex" role="search">
                <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search" />
                <button className="btn btn-outline-success" type="submit">Search</button>
            </form>
            </div>
        </div>
        </nav> 
    );
}

export default Navbar;
