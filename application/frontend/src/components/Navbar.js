// import React, { useState, useRef, useEffect } from 'react';
// import { Link } from 'react-router-dom';
// import './Navbar.css'

// function Navbar() {
//     // for invalid inputs
//     const sampleZipcodes = ['94132', '10001', '60614', '30301', '75201'];
//     const [zipcode, setZipcode] = useState('');
//     const [stores, setStores] = useState([]);
//     const [isSearching, setIsSearching] = useState(false);
//     const [showDropdown, setShowDropdown] = useState(false);
//     const [error, setError] = useState('');  
//     const dropdownRef = useRef(null);
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     useEffect(() => {
//         const userId = localStorage.getItem('userId');
//         console.log("USERID: " + userId);
//         setIsLoggedIn(true);
//     }, []);

//     const isValidZip = (zip) => /^\d{5}$/.test(zip); 

//     const handleSearch = async () => {
//         console.log("handleSearch called with zipcode:", zipcode);
    
//         if (!isValidZip(zipcode)) {
//             setError(`It's an invalid input. Here are 5 sample ZIP codes you can try: ${sampleZipcodes.join(', ')}`);
//             setStores([]);
//             setShowDropdown(false);
//             return;
//         }
    
//         setError('');
//         setIsSearching(true);
//         try {
//             // First, get the coordinates from the ZIP code
//             const geocodeResponse = await fetch(`http://localhost:8000/api/geocodeNotLoggedIn?zip_code=${zipcode}`);
//             if (!geocodeResponse.ok) {
//                 throw new Error('Geocoding failed');
//             }
//             const coordinates = await geocodeResponse.json();
            
//             // Then use the coordinates to search for stores
//             const storeResponse = await fetch(`http://localhost:8000/api/storeSearchNotLoggedIn?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}`);
//             if (!storeResponse.ok) {
//                 throw new Error('Store search failed');
//             }
//             const data = await storeResponse.json();
//             console.log('Fetched stores:', data);
            
//             // Sort stores by rating in descending order
//             const sortedStores = data.stores.sort((a, b) => b.rating - a.rating);
//             setStores(sortedStores);
//             setShowDropdown(true);
//         } catch (error) {
//             console.error('Error:', error);
//             setStores([]);
//             setShowDropdown(false);
//             setError("Failed to fetch stores. Please try again.");
//         }
//         setIsSearching(false);
//     };

//     useEffect(() => {
//         function handleClickOutside(event) {
//             if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
//                 setShowDropdown(false);
//             }
//         }

//         document.addEventListener("mousedown", handleClickOutside);
//         return () => {
//             document.removeEventListener("mousedown", handleClickOutside);
//         };
//     }, []);

//     return (
//         <div>
//             <nav className="navbar navbar-expand-lg bg-body-tertiary custom-navbar">
//                 <div className="container-fluid">
//                 <Link className="navbar-brand" to={isLoggedIn ? "/dashboard" : "/"}>GroceryGenie</Link>
//                     <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
//                         <span className="navbar-toggler-icon"></span>
//                     </button>
//                     <div className="collapse navbar-collapse" id="navbarSupportedContent">
//                         <ul className="navbar-nav me-auto mb-2 mb-lg-0">
//                             <li className="nav-item">
//                                 <Link className="nav-link" to="/features">Features</Link>
//                             </li>
//                             <li className="nav-item">
//                                 <a className="nav-link" href="/contact">Contact</a>
//                             </li>
//                             <li className="nav-item">
//                                 <a className="nav-link" href="/aboutus">About Us</a>
//                             </li>
//                         </ul>
//                         <ul className="navbar-nav">
//                                 <a className="nav-link me-3" href="/login">Sign In</a>
//                         </ul>
//                         <div className="d-flex position-relative">
//                             <input
//                                 className="form-control me-2"
//                                 type="search"
//                                 placeholder="Enter ZIP Code"
//                                 value={zipcode}
//                                 onChange={(e) => {
//                                     setZipcode(e.target.value);
//                                     setError('');
//                                 }}
//                                 maxLength="5"
//                             />
//                             <button className="btn btn-outline-success" onClick={handleSearch} type="button">
//                                 Search
//                             </button>
                            
//                             {showDropdown && stores.length > 0 && (
//                                 <div ref={dropdownRef} className="position-absolute top-100 start-0 mt-1 w-100 bg-white border rounded shadow-sm" style={{ maxHeight: '300px', overflowY: 'auto', zIndex: 1000 }}>
//                                     {stores.map((store, index) => (
//                                         <div key={index} className="p-2 hover-bg-light border-bottom">
//                                             <div className="d-flex justify-content-between align-items-center">
//                                                 <strong>{store.name}</strong>
//                                                 <span className="badge bg-success">Rating: {store.rating}⭐</span>
//                                             </div>
//                                             <small className="text-muted">{store.address}</small>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </nav>

//             {isSearching && (
//                 <div className="text-center mt-3">
//                     <div className="spinner-border text-primary" role="status">
//                         <span className="visually-hidden">Searching for stores...</span>
//                     </div>
//                 </div>
//             )}

//             {error && (
//                 <div className="container mt-3">
//                     <div className="alert alert-danger" role="alert">
//                         {error}
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }

// export default Navbar;

import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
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
            const geocodeResponse = await fetch(`http://localhost:8000/api/geocodeNotLoggedIn?zip_code=${zipcode}`);
            if (!geocodeResponse.ok) throw new Error('Geocoding failed');
            const coordinates = await geocodeResponse.json();
            
            const storeResponse = await fetch(`http://localhost:8000/api/storeSearchNotLoggedIn?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}`);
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
                                <Link className="nav-link" to="/features">Features</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/aboutus">About Us</Link>
                            </li>
                        </ul>

                        <ul className="navbar-nav">
                            {isLoggedIn ? (
                                <button 
                                    className="nav-link me-3 btn btn-link" 
                                    onClick={handleSignOut}
                                    style={{ border: 'none', background: 'none', cursor: 'pointer' }}
                                >
                                    Sign Out
                                </button>
                            ) : (
                                <Link className="nav-link me-3" to="/login">Sign In</Link>
                            )}
                        </ul>

                        <div className="d-flex position-relative">
                            <input
                                className="form-control me-2"
                                type="search"
                                placeholder="Enter ZIP Code"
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