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
        <div>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/">Grocery Genie</Link>
                    <div className="collapse navbar-collapse" id="navbarNav">
                        <ul className="navbar-nav">
                            <li className="nav-item">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/about">About</Link>
                            </li>
                        </ul>
                        <div className="d-flex ms-auto position-relative" ref={dropdownRef}>
                            <input
                                type="text"
                                className="form-control me-2"
                                placeholder="Enter Zipcode"
                                value={zipcode}
                                onChange={(e) => {
                                    setZipcode(e.target.value);
                                    setError(''); 
                                }}
                                maxLength="5"
                            />
                            <button onClick={handleSearch} className="btn btn-success fw-bold rounded-pill px-4">Search</button>

                            {showDropdown && stores.length > 0 && (
                                <div
                                    className="dropdown-menu show"
                                    style={{
                                        position: 'absolute',
                                        top: '100%',
                                        left: 0,
                                        zIndex: 1000,
                                        maxHeight: '5.5rem',
                                        overflowY: 'auto',
                                        width: '100%',
                                    }}
                                >
                                    {stores.map((store, index) => (
                                        <div key={index} className="dropdown-item">
                                            {store.storeName}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {isSearching && (
                <div className="container mt-3">
                    <p>Searching for stores...</p>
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
