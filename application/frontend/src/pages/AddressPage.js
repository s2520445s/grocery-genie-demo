// // import axios from "axios";
// // import React, { useState, useEffect } from "react";
// // import { useNavigate } from "react-router-dom";
// // import AddressMap from "../assets/AddressMap.PNG";
// // import { useTranslation } from 'react-i18next';

// // const validStates = {
// //   "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
// //   "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia",
// //   "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa",
// //   "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
// //   "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri",
// //   "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey",
// //   "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio",
// //   "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina",
// //   "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont",
// //   "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"
// // };

// // export default function AddressesPage() {

// //     const [errors, setErrors] = useState({});
// //     const {t} = useTranslation();
// //     const buttonValue = "Sign Up";
// //     const token = localStorage.getItem("jwtToken");
// //     const userId = localStorage.getItem("userId");

// //     if (token) {
// //       setButtonValue("Save");
// //     } else {
// //       setButtonValue("Sign Up");
// //     }

// //     if (token && userId) {
// //       fetchAddresses();
// //     }

 
// //     if (token && userId) {
// //       fetchAddresses();
// //     }
// //   }, []); 
// //     const [isLoggedIn, setIsLoggedIn] = useState(false);

// //     useEffect(() => {
// //         const userId = localStorage.getItem('userId');
// //         setIsLoggedIn(!!userId);

// //         const guestData = localStorage.getItem("guestAddresses");
// //         if (!userId && guestData) {
// //             const parsed = JSON.parse(guestData);
// //             setAddresses(parsed);
// //         }

// //         if (userId && token) {
// //           axios.get(`http://127.0.0.1:8000/api/address/${userId}`, {
// //               headers: { Authorization: `Bearer ${token}` }
// //           })
// //           .then(res => {
// //               if (res.data.length > 0) {
// //                   const addressesFromBackend = res.data.map((item, index) => ({
// //                       id: item.id || index + 1,
// //                       name: item.name || `${t('AddressPage.defaultAddressName')} ${index + 1}`,
// //                       address: item.street,
// //                       city: item.city,
// //                       state: item.state,
// //                       zip: item.zip_code,
// //                       type: item.type || t('AddressPage.defaultAddressType'),
// //                       isDefault: index === res.data.length - 1,
// //                   }));
// //                   setAddresses(addressesFromBackend);
// //               }
// //           })
// //         }
// //     }, [t, token]);


// //   const handleNextOrSave = () => {
// //     if (!token) {
// //       navigate('/signup');
// //     }
// //     else {
// //       navigate('/dashboard');
// //     }
// //   }

// //   const navigate = useNavigate();

// //   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
// //   const [editingAddressId, setEditingAddressId] = useState(null);
// //   const [newAddress, setNewAddress] = useState({
// //     name: "",
// //     address: "",
// //     city: "",
// //     state: "",
// //     zip: "",
// //     type: "home",
// //     user_id: parseInt(localStorage.getItem("userId")),
// //   });

// //   const [addresses, setAddresses] = useState([]);

// //   const validateInputs = () => {
// //     const errs = {};
// //     const stateInput = newAddress.state.trim();
// //     const stateInputUpper = stateInput.toUpperCase();

// //     if (!/^\d+\s[A-Za-z\s.'-]+$/.test(newAddress.address) || newAddress.address.split(" ").length < 3) {
// //       errs.street = "Please enter a valid Street Name. Example: 123 Main St";
// //     }

// //     if (!/^[A-Za-z\s]+$/.test(newAddress.city)) {
// //       errs.city = "Please enter a valid City. Example: San Francisco";
// //     }

// //     if (!(validStates[stateInputUpper] || Object.values(validStates).some(name => name.toLowerCase() === stateInput.toLowerCase()))) {
// //       errs.state = "Please enter a valid U.S. State. Example: CA or California";
// //     }

// //     if (!/^\d{5}$/.test(newAddress.zip)) {
// //       errs.zip = "Please enter a valid Zip Code. Example: 94105";
// //     }

// //     setErrors(errs);
// //     return Object.keys(errs).length === 0;
// //   };

// //   const handleAddAddress = async (e) => {
// //     e.preventDefault();
// //     if (!validateInputs()) return;


// //         const payload = {
// //             street: newAddress.address.trim(),
// //             city: newAddress.city.trim(),
// //             state: newAddress.state.trim(),
// //             zip_code: newAddress.zip.trim(),
// //             user_id: newAddress.user_id
// //         };

// //         const fetchNearbyStores = async (zipCode) => {
// //             try {
// //                 const geoRes = await axios.get("http://127.0.0.1:8000/api/geocodeNotLoggedIn", {
// //                     params: { zip_code: zipCode }
// //                 });

// //                 const { latitude, longitude } = geoRes.data;
// //                 const storeRes = await axios.get("http://127.0.0.1:8000/api/storeSearchNotLoggedIn", {
// //                     params: { latitude, longitude }
// //                 });

// //                 const stores = storeRes.data.stores;
// //                 // Store the stores with the zip code as the key
// //                 const existingStores = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
// //                 existingStores[zipCode] = stores;
// //                 localStorage.setItem("guestStoresMap", JSON.stringify(existingStores));
// //                 console.log("Fetched and saved guest stores for zip:", zipCode, stores);
// //             } catch (err) {
// //                 console.error("Failed to fetch nearby stores:", err);
// //             }
// //         };

// //         if (!isLoggedIn) {
// //             const existing = JSON.parse(localStorage.getItem("guestAddresses") || "[]");

// //             let updatedList;
// //             if (editingAddressId !== null) {
// //                 updatedList = existing.map((addr) =>
// //                     addr.id === editingAddressId ? { ...newAddress, id: editingAddressId } : addr
// //                 );
// //             } else {

// //                 const isDuplicate = existing.some(addr =>
// //                     addr.address === newAddress.address &&
// //                     addr.city === newAddress.city &&
// //                     addr.state === newAddress.state &&
// //                     addr.zip === newAddress.zip
// //                 );
// //                 if (!isDuplicate) {
// //                     const maxId = Math.max(0, ...existing.map(a => a.id || 0));
// //                     const newEntry = {
// //                         ...newAddress,
// //                         id: maxId + 1,
// //                         isDefault: existing.length === 0,
// //                     };
// //                     updatedList = [...existing.map(a => ({ ...a, isDefault: false })), newEntry];
// //                 } else {
// //                     updatedList = existing;
// //                 }
// //             }

// //             localStorage.setItem("guestAddresses", JSON.stringify(updatedList));
// //             setAddresses(updatedList);
// //             alert("Address saved locally!");
// //             await fetchNearbyStores(newAddress.zip);

// //             setIsAddModalOpen(false);
// //             setEditingAddressId(null);
// //             return;
// //         }


// //         // Logged-in user: call backend
// //         console.log("Submitting payload:", payload);
// //         try {
// //             const res = await axios.post("http://127.0.0.1:8000/api/address", payload, {
// //                 headers: {
// //                     Authorization: `Bearer ${token}`
// //                 }
// //             });

// //             alert("This is error #1: " + res.data.message || "Address saved!");
// //             await fetchNearbyStores(newAddress.zip);

// //             const address_id = res.data.address_id;
// //             const user_id = parseInt(localStorage.getItem("userId"));

// //             try {
// //                 await axios.post("http://127.0.0.1:8000/api/PostUserStores", null, {
// //                     params: { user_id, address_id },
// //                     headers: { Authorization: `Bearer ${token}` }
// //                 });
// //                 console.log("Posted stores to database");
// //             } catch (err) {
// //                 console.log("Failed to post stores:", err);
// //             }

// //             if (editingAddressId !== null) {
// //                 setAddresses((prev) =>
// //                     prev.map((addr) =>
// //                         addr.id === editingAddressId ? { ...addr, ...newAddress } : addr
// //                     )
// //                 );
// //                 setEditingAddressId(null);
// //             } else {
// //                 const isFirst = addresses.length === 0;

// //         const newEntry = {
// //           ...newAddress,
// //           id: addresses.length ? addresses[addresses.length - 1].id + 1 : 1,
// //           isDefault: isFirst,
// //         };

// //         const updated = isFirst
// //           ? [newEntry]
// //           : [...addresses.map((a) => ({ ...a, isDefault: false })), newEntry];

// //         setAddresses(updated);
// //       }

// //       setNewAddress({
// //         name: "",
// //         address: "",
// //         city: "",
// //         state: "",
// //         zip: "",
// //         type: "home",
// //         user_id: parseInt(localStorage.getItem("userId")),
// //       });
// //       await fetchAddresses();
// //       setIsAddModalOpen(false);
// //       setErrors({});
// //     } catch (error) {
// //       console.error("Error saving address:", error);
// //       alert(error?.response?.data?.detail || "Failed to save address.");
// //     }
// //   };
// //             setNewAddress({
// //                 name: "",
// //                 address: "",
// //                 city: "",
// //                 state: "",
// //                 zip: "",
// //                 type: t('AddressPage.defaultAddressType'),
// //                 user_id: parseInt(localStorage.getItem("userId")),
// //             });

// //             setIsAddModalOpen(false);
// //             setErrors({});
// //         } catch (error) {
// //             console.error("Error saving address:", error);
// //             alert("This is the error #2: " + error?.response?.data?.detail || "Failed to save address.");
// //         }
// //     };



// //   const handleSetDefault = (id) => {
// //     setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
// //   };

// //   const handleDeleteAddress = async (address_id) => {
// //     if (!window.confirm("Are you sure you want to delete this address?")) return;

// //     try {
// //       await axios.delete(`http://127.0.0.1:8000/api/address/${address_id}`, {
// //         headers: { Authorization: `Bearer ${token}` }
// //       });

// //       // refresh from backend after deletion
// //       setAddresses(prev => prev.filter(a => a.address_id !== address_id));
// //     } catch (err) {
// //       console.error("Delete failed:", err);
// //       alert("Failed to delete address.");
// //     }
// //   };


// //   const handleEditAddress = (address) => {
// //     setEditingAddressId(address.address_id);
// //     setNewAddress({
// //       name: address.name,
// //       address: address.address,
// //       city: address.city,
// //       state: address.state,
// //       zip: address.zip,
// //       type: address.type,
// //     });
// //     setIsAddModalOpen(true);
// //   };

// //   return (
// //     <div className="container py-4">
// //       <h2>Addresses</h2>

// //       <div className="row mb-4">
// //         <div className="col-12 text-center">
// //           <img src={AddressMap} alt="Map" className="img-fluid rounded-3" style={{ maxHeight: "300px", width: "100%", objectFit: "cover", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)" }} />
// //         </div>
// //       </div>

// //       <div className="row mb-3">
// //         <div className="col-md-8 offset-md-4 text-end">
// //           <button className="btn btn-success" onClick={() => setIsAddModalOpen(true)}>+ Add Address</button>
// //         </div>
// //       </div>
// //             <div className="row mb-3">
// //                 <div className="col-md-8 offset-md-4 text-end">
// //                     <button
// //                         className="btn btn-success"
// //                         onClick={() => {
// //                             setIsAddModalOpen(true);
// //                             setEditingAddressId(null);
// //                             setNewAddress({
// //                                 name: "",
// //                                 address: "",
// //                                 city: "",
// //                                 state: "",
// //                                 zip: "",
// //                                 type: t('AddressPage.defaultAddressType'),
// //                                 user_id: parseInt(localStorage.getItem("userId")),
// //                             });
// //                             setErrors({});
// //                         }}
// //                     >
// //                         {t('AddressPage.addAddress')}
// //                     </button>

// //                 </div>
// //             </div>

// //       <div className="row">
// //         <div className="col-md-8" style={{ marginTop: "-47px" }}>
// //           <div className="row">
// //             {addresses.map((address) => (
// //               <div className="col-md-6 col-lg-4 mb-4" key={address.address_id}>
// //                 <div className="card h-100">
// //                   <div className="card-body shadow-sm">
// //                     <h5 className="card-title">
// //                       {address.name}{" "}
// //                       {address.isDefault && (<span className="badge bg-success ms-2">Default</span>)}
// //                     </h5>
// //                     <p className="card-text">
// //                       {address.address}
// //                       <br />
// //                       {address.city}, {address.state} {address.zip}
// //                     </p>
// //                     <div className="d-flex justify-content-between mt-3">
// //                       <div className="btn-group">
// //                         <button className="btn btn-outline-success btn-sm" onClick={() => handleSetDefault(address.address_id)}>Set as Default</button>
// //                         <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEditAddress(address)}>Edit</button>
// //                       </div>
// //                       <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteAddress(address.address_id)}>Delete</button>
// //                     </div>
// //                   </div>
// //                 </div>
// //               </div>
// //             ))}
// //           </div>
// //         </div>

// //         <div className="col-md-4">
// //           <div className="card shadow-sm p-4 mb-3" style={{ padding: "0.5rem" }}>
// //             <h3 className="mb-4" style={{ fontSize: "1.2rem", lineHeight: "1rem" }}>Want to save all your lists?</h3>
// //             <ul className="list-unstyled" style={{ fontSize: "1.0rem", lineHeight: "1rem" }}>
// //               <li className="mb-2">✔️ Share your Lists</li>
// //               <li className="mb-2">✔️ Compare Stores</li>
// //               <li className="mb-2">✔️ Use Location-Based Reminders</li>
// //               <li className="mb-2">✔️ Use AI Generation to Create Lists for you</li>
// //             </ul>
// //             <p className="fw-semibold mt-3" style={{ fontSize: "1.0rem" }}>Take Advantage of these Great Features by Signing Up Below!</p>
// //           </div>
// //           <button className="btn btn-success w-100" onClick={handleNextOrSave}>{buttonValue}</button>
// //         </div>
// //       </div>

// //       {isAddModalOpen && (
// //         <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
// //           <div className="modal-dialog">
// //             <form className="modal-content" onSubmit={handleAddAddress}>
// //               <div className="modal-header">
// //                 <h5 className="modal-title">{editingAddressId ? "Edit Address" : "Add Address"}</h5>
// //                 <button type="button" className="btn-close" onClick={() => {
// //                   setIsAddModalOpen(false); setEditingAddressId(null);
// //                   setNewAddress({
// //                     name: "",
// //                     address: "",
// //                     city: "",
// //                     state: "",
// //                     zip: "",
// //                     type: "home",
// //                   });
// //                   setErrors({});
// //                 }}></button>
// //               </div>
// //               <div className="modal-body">
// //                 <input
// //                   className="form-control mb-2"
// //                   placeholder="Address Name"
// //                   value={newAddress.name}
// //                   onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} />
// //                 <input
// //                   className="form-control mb-2"
// //                   placeholder="Street Address"
// //                   required
// //                   value={newAddress.address}
// //                   onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })} />
// //                 {errors.street && <div className="text-danger small">{errors.street}</div>}
// //                 <input
// //                   className="form-control mb-2"
// //                   placeholder="City"
// //                   required
// //                   value={newAddress.city}
// //                   onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
// //                 {errors.city && <div className="text-danger small">{errors.city}</div>}
// //                 <input
// //                   className="form-control mb-2"
// //                   placeholder="State"
// //                   required
// //                   value={newAddress.state}
// //                   onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} />
// //                 {errors.state && <div className="text-danger small">{errors.state}</div>}
// //                 <input
// //                   className="form-control mb-2"
// //                   placeholder="Zip"
// //                   required
// //                   value={newAddress.zip}
// //                   onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })} />
// //                 {errors.zip && <div className="text-danger small">{errors.zip}</div>}
// //                 <select
// //                   className="form-select"
// //                   value={newAddress.type}
// //                   onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value })}>
// //                   <option value="home">Home</option>
// //                   <option value="work">Work</option>
// //                   <option value="other">Other</option>
// //                 </select>
// //               </div>
// //               <div className="modal-footer">
// //                 <button type="button" className="btn btn-outline-secondary" onClick={() => {
// //                   setIsAddModalOpen(false); setEditingAddressId(null);
// //                   setNewAddress({
// //                     name: "",
// //                     address: "",
// //                     city: "",
// //                     state: "",
// //                     zip: "",
// //                     type: "home",
// //                   });
// //                   setErrors({});
// //                 }}>Cancel</button>
// //                 <button type="submit" className="btn btn-success">{editingAddressId ? "Update Address" : "Save Address"}</button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }


// import axios from "axios";
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import AddressMap from "../assets/AddressMap.PNG";
// import { useTranslation } from 'react-i18next';

// const validStates = {
//     "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
//     "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia",
//     "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa",
//     "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
//     "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri",
//     "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey",
//     "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio",
//     "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina",
//     "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont",
//     "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"
// };

// export default function AddressesPage() {

//     const [errors, setErrors] = useState({});
//     const {t} = useTranslation();
//     const buttonValue = "Sign Up";
//     const token = localStorage.getItem("jwtToken");
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     useEffect(() => {
//         const userId = localStorage.getItem('userId');
//         setIsLoggedIn(!!userId);

//         const guestData = localStorage.getItem("guestAddresses");
//         if (!userId && guestData) {
//             const parsed = JSON.parse(guestData);
//             setAddresses(parsed);
//         }
//     }, []);


//     const handleNextOrSave = () => {
//         //console.log("this is the token " + token)
//         if (isLoggedIn) {
//             navigate('/dashboard');
//         }
//         else
//         {
//             navigate('/list');
//         }
//     }

//     const navigate = useNavigate();

//     const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//     const [editingAddressId, setEditingAddressId] = useState(null);
//     const [newAddress, setNewAddress] = useState({
//         name: "",
//         address: "",
//         city: "",
//         state: "",
//         zip: "",
//         type: t('AddressPage.defaultAddressType'),
//         user_id: parseInt(localStorage.getItem("userId")),
//     });

//     const [addresses, setAddresses] = useState([
//         {
//             id: 1,
//             name: t('AddressPage.defaultAddressName'),
//             address: "123 Main St",
//             city: "San Francisco",
//             state: "CA",
//             zip: "94105",
//             type: t('AddressPage.defaultAddressType'),
//             isDefault: true,
//         },
//     ]);

//     const validateInputs = () => {
//         const errs = {};
//         const stateInput = newAddress.state.trim();
//         const stateInputUpper = stateInput.toUpperCase();

//         if (!/^\d+\s[A-Za-z\s.'-]+$/.test(newAddress.address) || newAddress.address.split(" ").length < 3) {
//             errs.street = t('AddressPage.validStreetError');
//         }

//         if (!/^[A-Za-z\s]+$/.test(newAddress.city)) {
//             errs.city = t('AddressPage.validCityError');
//         }

//         if (!(validStates[stateInputUpper] || Object.values(validStates).some(name => name.toLowerCase() === stateInput.toLowerCase()))) {
//             errs.state = t('AddressPage.validStateError');
//         }

//         if (!/^\d{5}$/.test(newAddress.zip)) {
//             errs.zip = t('AddressPage.validZipError');
//         }

//         setErrors(errs);
//         return Object.keys(errs).length === 0;
//     };

//     const handleAddAddress = async (e) => {
//         e.preventDefault();
//         if (!validateInputs()) return;

//         const payload = {
//             street: newAddress.address.trim(),
//             city: newAddress.city.trim(),
//             state: newAddress.state.trim(),
//             zip_code: newAddress.zip.trim(),
//             user_id: newAddress.user_id
//         };

//         const fetchNearbyStores = async (zipCode) => {
//             try {
//                 const geoRes = await axios.get("http://127.0.0.1:8000/api/geocodeNotLoggedIn", {
//                     params: { zip_code: zipCode }
//                 });

//                 const { latitude, longitude } = geoRes.data;
//                 const storeRes = await axios.get("http://127.0.0.1:8000/api/storeSearchNotLoggedIn", {
//                     params: { latitude, longitude }
//                 });

//                 const stores = storeRes.data.stores;
//                 // Store the stores with the zip code as the key
//                 const existingStores = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
//                 existingStores[zipCode] = stores;
//                 localStorage.setItem("guestStoresMap", JSON.stringify(existingStores));
//                 console.log("Fetched and saved guest stores for zip:", zipCode, stores);
//             } catch (err) {
//                 console.error("Failed to fetch nearby stores:", err);
//             }
//         };

//         if (!isLoggedIn) {
//             const existing = JSON.parse(localStorage.getItem("guestAddresses") || "[]");

//             let updatedList;
//             if (editingAddressId !== null) {
//                 updatedList = existing.map((addr) =>
//                     addr.id === editingAddressId ? { ...newAddress, id: editingAddressId } : addr
//                 );
//             } else {

//                 const isDuplicate = existing.some(addr =>
//                     addr.address === newAddress.address &&
//                     addr.city === newAddress.city &&
//                     addr.state === newAddress.state &&
//                     addr.zip === newAddress.zip
//                 );
//                 if (!isDuplicate) {
//                     const maxId = Math.max(0, ...existing.map(a => a.id || 0));
//                     const newEntry = {
//                         ...newAddress,
//                         id: maxId + 1,
//                         isDefault: existing.length === 0,
//                     };
//                     updatedList = [...existing.map(a => ({ ...a, isDefault: false })), newEntry];
//                 } else {
//                     updatedList = existing;
//                 }
//             }

//             localStorage.setItem("guestAddresses", JSON.stringify(updatedList));
//             setAddresses(updatedList);
//             alert("Address saved locally!");
//             await fetchNearbyStores(newAddress.zip);

//             setIsAddModalOpen(false);
//             setEditingAddressId(null);
//             return;
//         }


//         // Logged-in user: call backend
//         console.log("Submitting payload:", payload);
//         try {
//             const res = await axios.post("http://127.0.0.1:8000/api/address", payload, {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             });

//             alert("This is error #1: " + res.data.message || "Address saved!");
//             await fetchNearbyStores(newAddress.zip);

//             const address_id = res.data.address_id;
//             const user_id = parseInt(localStorage.getItem("userId"));

//             try {
//                 await axios.post("http://127.0.0.1:8000/api/PostUserStores", null, {
//                     params: { user_id, address_id },
//                     headers: { Authorization: `Bearer ${token}` }
//                 });
//                 console.log("Posted stores to database");
//             } catch (err) {
//                 console.log("Failed to post stores:", err);
//             }

//             if (editingAddressId !== null) {
//                 setAddresses((prev) =>
//                     prev.map((addr) =>
//                         addr.id === editingAddressId ? { ...addr, ...newAddress } : addr
//                     )
//                 );
//                 setEditingAddressId(null);
//             } else {
//                 const isFirst = addresses.length === 0;

//                 const newEntry = {
//                     ...newAddress,
//                     id: addresses.length ? addresses[addresses.length - 1].id + 1 : 1,
//                     isDefault: isFirst,
//                 };

//                 const updated = isFirst
//                     ? [newEntry]
//                     : [...addresses.map((a) => ({ ...a, isDefault: false })), newEntry];

//                 setAddresses(updated);
//             }

//             setNewAddress({
//                 name: "",
//                 address: "",
//                 city: "",
//                 state: "",
//                 zip: "",
//                 type: t('AddressPage.defaultAddressType'),
//                 user_id: parseInt(localStorage.getItem("userId")),
//             });

//             setIsAddModalOpen(false);
//             setErrors({});
//         } catch (error) {
//             console.error("Error saving address:", error);
//             alert("This is the error #2: " + error?.response?.data?.detail || "Failed to save address.");
//         }
//     };



//     const handleSetDefault = (id) => {
//         setAddresses((prev) => prev.map((a) => ({...a, isDefault: a.id === id})));
//     };

//     const handleDeleteAddress = (id) => {
//         if (!window.confirm(t('AddressPage.deleteConfirmation'))) return;

//         const addressToDelete = addresses.find(a => a.id === id);
//         const updated = addresses.filter((a) => a.id !== id);
//         setAddresses(updated);

//         if (!isLoggedIn) {
//             localStorage.setItem("guestAddresses", JSON.stringify(updated));

//             // Remove stores for this address's zip code
//             if (addressToDelete) {
//                 const storesMap = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
//                 delete storesMap[addressToDelete.zip];
//                 localStorage.setItem("guestStoresMap", JSON.stringify(storesMap));
//             }
//         }
//     };

//     const handleEditAddress = (address) => {
//         setEditingAddressId(address.id);
//         setNewAddress({
//             name: address.name,
//             address: address.address,
//             city: address.city,
//             state: address.state,
//             zip: address.zip,
//             type: address.type,
//         });
//         setIsAddModalOpen(true);
//     };

//     return (
//         <div className="container py-4">
//             <h2>{t('AddressPage.title')}</h2>

//             <div className="row mb-4">
//                 <div className="col-12 text-center">
//                     <img src={AddressMap} alt="Map" className="img-fluid rounded-3" style={{maxHeight: "300px", width: "100%", objectFit: "cover", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)"}}/>
//                 </div>
//             </div>

//             <div className="row mb-3">
//                 <div className="col-md-8 offset-md-4 text-end">
//                     <button
//                         className="btn btn-success"
//                         onClick={() => {
//                             setIsAddModalOpen(true);
//                             setEditingAddressId(null);
//                             setNewAddress({
//                                 name: "",
//                                 address: "",
//                                 city: "",
//                                 state: "",
//                                 zip: "",
//                                 type: t('AddressPage.defaultAddressType'),
//                                 user_id: parseInt(localStorage.getItem("userId")),
//                             });
//                             setErrors({});
//                         }}
//                     >
//                         {t('AddressPage.addAddress')}
//                     </button>

//                 </div>
//             </div>

//             <div className="row">
//                 <div className="col-md-8" style={{marginTop: "-47px"}}>
//                     <div className="row">
//                         {addresses.map((address) => (
//                             <div className="col-md-6 col-lg-4 mb-4" key={address.id}>
//                                 <div className="card h-100">
//                                     <div className="card-body shadow-sm">
//                                         <h5 className="card-title">
//                                             {address.name}{" "}
//                                             {address.isDefault && (<span className="badge bg-success ms-2">{t('AddressPage.defaultAttribute')}</span>)}
//                                         </h5>
//                                         <p className="card-text">
//                                             {address.address}
//                                             <br />
//                                             {address.city}, {address.state} {address.zip}
//                                         </p>
//                                         <div className="d-flex justify-content-between mt-3">
//                                             <div className="btn-group">
//                                                 <button className="btn btn-outline-success btn-sm" onClick={() => handleSetDefault(address.id)}>{t('AddressPage.setDefaultButton')}</button>
//                                                 <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEditAddress(address)}>{t('AddressPage.editButton')}</button>
//                                             </div>
//                                             <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteAddress(address.id)}>{t('AddressPage.deleteButton')}</button>
//                                         </div>
//                                     </div>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>
//                 </div>

//                 <div className="col-md-4">
//                     <div className="card shadow-sm p-4 mb-3" style={{ padding: "0.5rem" }}>
//                         <h3 className="mb-4" style={{fontSize: "1.2rem", lineHeight: "1rem"}}>{t('AddressPage.incentiveHeader')}</h3>
//                         <ul className="list-unstyled" style={{fontSize: "1.0rem", lineHeight: "1rem"}}>
//                             <li className="mb-2">{t('AddressPage.incentive1')}</li>
//                             <li className="mb-2">{t('AddressPage.incentive2')}</li>
//                             <li className="mb-2">{t('AddressPage.incentive3')}</li>
//                             <li className="mb-2">{t('AddressPage.incentive4')}</li>
//                         </ul>
//                         <p className="fw-semibold mt-3" style={{fontSize: "1.0rem"}}>{t('AddressPage.incentiveFooter')}</p>
//                     </div>
//                     <button className="btn btn-success w-100" onClick={handleNextOrSave}>{buttonValue}</button>
//                 </div>
//             </div>

//             {isAddModalOpen && (
//                 <div className="modal d-block" tabIndex="-1" style={{backgroundColor: "rgba(0, 0, 0, 0.5)"}}>
//                     <div className="modal-dialog">
//                         <form className="modal-content" onSubmit={handleAddAddress}>
//                             <div className="modal-header">
//                                 <h5 className="modal-title">{editingAddressId ? "Edit Address" : "Add Address"}</h5>
//                                 <button type="button" className="btn-close" onClick={() => {setIsAddModalOpen(false); setEditingAddressId(null);
//                                     setNewAddress({
//                                         name: "",
//                                         address: "",
//                                         city: "",
//                                         state: "",
//                                         zip: "",
//                                         type: t('AddressPage.defaultAddressType'),
//                                     });
//                                     setErrors({});
//                                 }}></button>
//                             </div>
//                             <div className="modal-body">
//                                 <input
//                                     className="form-control mb-2"
//                                     placeholder={t('AddressPage.addressMenuName')}
//                                     value={newAddress.name}
//                                     onChange={(e) => setNewAddress({...newAddress, name: e.target.value})}/>
//                                 <input
//                                     className="form-control mb-2"
//                                     placeholder={t('AddressPage.addressMenuStreet')}
//                                     required
//                                     value={newAddress.address}
//                                     onChange={(e) => setNewAddress({...newAddress, address: e.target.value})}/>
//                                 {errors.street && <div className="text-danger small">{errors.street}</div>}
//                                 <input
//                                     className="form-control mb-2"
//                                     placeholder={t('AddressPage.addressMenuCity')}
//                                     required
//                                     value={newAddress.city}
//                                     onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}/>
//                                 {errors.city && <div className="text-danger small">{errors.city}</div>}
//                                 <input
//                                     className="form-control mb-2"
//                                     placeholder={t('AddressPage.addressMenuState')}
//                                     required
//                                     value={newAddress.state}
//                                     onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}/>
//                                 {errors.state && <div className="text-danger small">{errors.state}</div>}
//                                 <input
//                                     className="form-control mb-2"
//                                     placeholder={t('AddressPage.addressMenuZip')}
//                                     required
//                                     value={newAddress.zip}
//                                     onChange={(e) => setNewAddress({...newAddress, zip: e.target.value})}/>
//                                 {errors.zip && <div className="text-danger small">{errors.zip}</div>}
//                                 <select
//                                     className="form-select"
//                                     value={newAddress.type}
//                                     onChange={(e) => setNewAddress({...newAddress, type: e.target.value})}>
//                                     <option value="home">{t('AddressPage.addressMenuHome')}</option>
//                                     <option value="work">{t('AddressPage.addressMenuWork')}</option>
//                                     <option value="other">{t('AddressPage.addressMenuOther')}</option>
//                                 </select>
//                             </div>
//                             <div className="modal-footer">
//                                 <button type="button" className="btn btn-outline-secondary" onClick={() => {setIsAddModalOpen(false); setEditingAddressId(null);
//                                     setNewAddress({
//                                         name: "",
//                                         address: "",
//                                         city: "",
//                                         state: "",
//                                         zip: "",
//                                         type: t('AddressPage.defaultAddressType'),
//                                     });
//                                     setErrors({});
//                                 }}>{t('AddressPage.cancelButton')}</button>
//                                 <button type="submit" className="btn btn-success">{editingAddressId ? t('AddressPage.addressMenuUpdate') : t('AddressPage.addressMenuSave')}</button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }



// import axios from "axios";
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import AddressMap from "../assets/AddressMap.PNG";
// import { useTranslation } from 'react-i18next';

// const validStates = {
//   "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
//   "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia",
//   "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa",
//   "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
//   "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri",
//   "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey",
//   "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio",
//   "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina",
//   "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont",
//   "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"
// };

// export default function AddressesPage() {

//     const [errors, setErrors] = useState({});
//     const {t} = useTranslation();
//     const buttonValue = "Sign Up";
//     const token = localStorage.getItem("jwtToken");
//     const userId = localStorage.getItem("userId");

//     if (token) {
//       setButtonValue("Save");
//     } else {
//       setButtonValue("Sign Up");
//     }

//     if (token && userId) {
//       fetchAddresses();
//     }

 
//     if (token && userId) {
//       fetchAddresses();
//     }
//   }, []); 
//     const [isLoggedIn, setIsLoggedIn] = useState(false);

//     useEffect(() => {
//         const userId = localStorage.getItem('userId');
//         setIsLoggedIn(!!userId);

//         const guestData = localStorage.getItem("guestAddresses");
//         if (!userId && guestData) {
//             const parsed = JSON.parse(guestData);
//             setAddresses(parsed);
//         }

//         if (userId && token) {
//           axios.get(`http://127.0.0.1:8000/api/address/${userId}`, {
//               headers: { Authorization: `Bearer ${token}` }
//           })
//           .then(res => {
//               if (res.data.length > 0) {
//                   const addressesFromBackend = res.data.map((item, index) => ({
//                       id: item.id || index + 1,
//                       name: item.name || `${t('AddressPage.defaultAddressName')} ${index + 1}`,
//                       address: item.street,
//                       city: item.city,
//                       state: item.state,
//                       zip: item.zip_code,
//                       type: item.type || t('AddressPage.defaultAddressType'),
//                       isDefault: index === res.data.length - 1,
//                   }));
//                   setAddresses(addressesFromBackend);
//               }
//           })
//         }
//     }, [t, token]);


//   const handleNextOrSave = () => {
//     if (!token) {
//       navigate('/signup');
//     }
//     else {
//       navigate('/dashboard');
//     }
//   }

//   const navigate = useNavigate();

//   const [isAddModalOpen, setIsAddModalOpen] = useState(false);
//   const [editingAddressId, setEditingAddressId] = useState(null);
//   const [newAddress, setNewAddress] = useState({
//     name: "",
//     address: "",
//     city: "",
//     state: "",
//     zip: "",
//     type: "home",
//     user_id: parseInt(localStorage.getItem("userId")),
//   });

//   const [addresses, setAddresses] = useState([]);

//   const validateInputs = () => {
//     const errs = {};
//     const stateInput = newAddress.state.trim();
//     const stateInputUpper = stateInput.toUpperCase();

//     if (!/^\d+\s[A-Za-z\s.'-]+$/.test(newAddress.address) || newAddress.address.split(" ").length < 3) {
//       errs.street = "Please enter a valid Street Name. Example: 123 Main St";
//     }

//     if (!/^[A-Za-z\s]+$/.test(newAddress.city)) {
//       errs.city = "Please enter a valid City. Example: San Francisco";
//     }

//     if (!(validStates[stateInputUpper] || Object.values(validStates).some(name => name.toLowerCase() === stateInput.toLowerCase()))) {
//       errs.state = "Please enter a valid U.S. State. Example: CA or California";
//     }

//     if (!/^\d{5}$/.test(newAddress.zip)) {
//       errs.zip = "Please enter a valid Zip Code. Example: 94105";
//     }

//     setErrors(errs);
//     return Object.keys(errs).length === 0;
//   };

//   const handleAddAddress = async (e) => {
//     e.preventDefault();
//     if (!validateInputs()) return;


//         const payload = {
//             street: newAddress.address.trim(),
//             city: newAddress.city.trim(),
//             state: newAddress.state.trim(),
//             zip_code: newAddress.zip.trim(),
//             user_id: newAddress.user_id
//         };

//         const fetchNearbyStores = async (zipCode) => {
//             try {
//                 const geoRes = await axios.get("http://127.0.0.1:8000/api/geocodeNotLoggedIn", {
//                     params: { zip_code: zipCode }
//                 });

//                 const { latitude, longitude } = geoRes.data;
//                 const storeRes = await axios.get("http://127.0.0.1:8000/api/storeSearchNotLoggedIn", {
//                     params: { latitude, longitude }
//                 });

//                 const stores = storeRes.data.stores;
//                 // Store the stores with the zip code as the key
//                 const existingStores = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
//                 existingStores[zipCode] = stores;
//                 localStorage.setItem("guestStoresMap", JSON.stringify(existingStores));
//                 console.log("Fetched and saved guest stores for zip:", zipCode, stores);
//             } catch (err) {
//                 console.error("Failed to fetch nearby stores:", err);
//             }
//         };

//         if (!isLoggedIn) {
//             const existing = JSON.parse(localStorage.getItem("guestAddresses") || "[]");

//             let updatedList;
//             if (editingAddressId !== null) {
//                 updatedList = existing.map((addr) =>
//                     addr.id === editingAddressId ? { ...newAddress, id: editingAddressId } : addr
//                 );
//             } else {

//                 const isDuplicate = existing.some(addr =>
//                     addr.address === newAddress.address &&
//                     addr.city === newAddress.city &&
//                     addr.state === newAddress.state &&
//                     addr.zip === newAddress.zip
//                 );
//                 if (!isDuplicate) {
//                     const maxId = Math.max(0, ...existing.map(a => a.id || 0));
//                     const newEntry = {
//                         ...newAddress,
//                         id: maxId + 1,
//                         isDefault: existing.length === 0,
//                     };
//                     updatedList = [...existing.map(a => ({ ...a, isDefault: false })), newEntry];
//                 } else {
//                     updatedList = existing;
//                 }
//             }

//             localStorage.setItem("guestAddresses", JSON.stringify(updatedList));
//             setAddresses(updatedList);
//             alert("Address saved locally!");
//             await fetchNearbyStores(newAddress.zip);

//             setIsAddModalOpen(false);
//             setEditingAddressId(null);
//             return;
//         }


//         // Logged-in user: call backend
//         console.log("Submitting payload:", payload);
//         try {
//             const res = await axios.post("http://127.0.0.1:8000/api/address", payload, {
//                 headers: {
//                     Authorization: `Bearer ${token}`
//                 }
//             });

//             alert("This is error #1: " + res.data.message || "Address saved!");
//             await fetchNearbyStores(newAddress.zip);

//             const address_id = res.data.address_id;
//             const user_id = parseInt(localStorage.getItem("userId"));

//             try {
//                 await axios.post("http://127.0.0.1:8000/api/PostUserStores", null, {
//                     params: { user_id, address_id },
//                     headers: { Authorization: `Bearer ${token}` }
//                 });
//                 console.log("Posted stores to database");
//             } catch (err) {
//                 console.log("Failed to post stores:", err);
//             }

//             if (editingAddressId !== null) {
//                 setAddresses((prev) =>
//                     prev.map((addr) =>
//                         addr.id === editingAddressId ? { ...addr, ...newAddress } : addr
//                     )
//                 );
//                 setEditingAddressId(null);
//             } else {
//                 const isFirst = addresses.length === 0;

//         const newEntry = {
//           ...newAddress,
//           id: addresses.length ? addresses[addresses.length - 1].id + 1 : 1,
//           isDefault: isFirst,
//         };

//         const updated = isFirst
//           ? [newEntry]
//           : [...addresses.map((a) => ({ ...a, isDefault: false })), newEntry];

//         setAddresses(updated);
//       }

//       setNewAddress({
//         name: "",
//         address: "",
//         city: "",
//         state: "",
//         zip: "",
//         type: "home",
//         user_id: parseInt(localStorage.getItem("userId")),
//       });
//       await fetchAddresses();
//       setIsAddModalOpen(false);
//       setErrors({});
//     } catch (error) {
//       console.error("Error saving address:", error);
//       alert(error?.response?.data?.detail || "Failed to save address.");
//     }
//   };
//             setNewAddress({
//                 name: "",
//                 address: "",
//                 city: "",
//                 state: "",
//                 zip: "",
//                 type: t('AddressPage.defaultAddressType'),
//                 user_id: parseInt(localStorage.getItem("userId")),
//             });

//             setIsAddModalOpen(false);
//             setErrors({});
//         } catch (error) {
//             console.error("Error saving address:", error);
//             alert("This is the error #2: " + error?.response?.data?.detail || "Failed to save address.");
//         }
//     };



//   const handleSetDefault = (id) => {
//     setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
//   };

//   const handleDeleteAddress = async (address_id) => {
//     if (!window.confirm("Are you sure you want to delete this address?")) return;

//     try {
//       await axios.delete(`http://127.0.0.1:8000/api/address/${address_id}`, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       // refresh from backend after deletion
//       setAddresses(prev => prev.filter(a => a.address_id !== address_id));
//     } catch (err) {
//       console.error("Delete failed:", err);
//       alert("Failed to delete address.");
//     }
//   };


//   const handleEditAddress = (address) => {
//     setEditingAddressId(address.address_id);
//     setNewAddress({
//       name: address.name,
//       address: address.address,
//       city: address.city,
//       state: address.state,
//       zip: address.zip,
//       type: address.type,
//     });
//     setIsAddModalOpen(true);
//   };

//   return (
//     <div className="container py-4">
//       <h2>Addresses</h2>

//       <div className="row mb-4">
//         <div className="col-12 text-center">
//           <img src={AddressMap} alt="Map" className="img-fluid rounded-3" style={{ maxHeight: "300px", width: "100%", objectFit: "cover", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)" }} />
//         </div>
//       </div>

//       <div className="row mb-3">
//         <div className="col-md-8 offset-md-4 text-end">
//           <button className="btn btn-success" onClick={() => setIsAddModalOpen(true)}>+ Add Address</button>
//         </div>
//       </div>
//             <div className="row mb-3">
//                 <div className="col-md-8 offset-md-4 text-end">
//                     <button
//                         className="btn btn-success"
//                         onClick={() => {
//                             setIsAddModalOpen(true);
//                             setEditingAddressId(null);
//                             setNewAddress({
//                                 name: "",
//                                 address: "",
//                                 city: "",
//                                 state: "",
//                                 zip: "",
//                                 type: t('AddressPage.defaultAddressType'),
//                                 user_id: parseInt(localStorage.getItem("userId")),
//                             });
//                             setErrors({});
//                         }}
//                     >
//                         {t('AddressPage.addAddress')}
//                     </button>

//                 </div>
//             </div>

//       <div className="row">
//         <div className="col-md-8" style={{ marginTop: "-47px" }}>
//           <div className="row">
//             {addresses.map((address) => (
//               <div className="col-md-6 col-lg-4 mb-4" key={address.address_id}>
//                 <div className="card h-100">
//                   <div className="card-body shadow-sm">
//                     <h5 className="card-title">
//                       {address.name}{" "}
//                       {address.isDefault && (<span className="badge bg-success ms-2">Default</span>)}
//                     </h5>
//                     <p className="card-text">
//                       {address.address}
//                       <br />
//                       {address.city}, {address.state} {address.zip}
//                     </p>
//                     <div className="d-flex justify-content-between mt-3">
//                       <div className="btn-group">
//                         <button className="btn btn-outline-success btn-sm" onClick={() => handleSetDefault(address.address_id)}>Set as Default</button>
//                         <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEditAddress(address)}>Edit</button>
//                       </div>
//                       <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteAddress(address.address_id)}>Delete</button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow-sm p-4 mb-3" style={{ padding: "0.5rem" }}>
//             <h3 className="mb-4" style={{ fontSize: "1.2rem", lineHeight: "1rem" }}>Want to save all your lists?</h3>
//             <ul className="list-unstyled" style={{ fontSize: "1.0rem", lineHeight: "1rem" }}>
//               <li className="mb-2">✔️ Share your Lists</li>
//               <li className="mb-2">✔️ Compare Stores</li>
//               <li className="mb-2">✔️ Use Location-Based Reminders</li>
//               <li className="mb-2">✔️ Use AI Generation to Create Lists for you</li>
//             </ul>
//             <p className="fw-semibold mt-3" style={{ fontSize: "1.0rem" }}>Take Advantage of these Great Features by Signing Up Below!</p>
//           </div>
//           <button className="btn btn-success w-100" onClick={handleNextOrSave}>{buttonValue}</button>
//         </div>
//       </div>

//       {isAddModalOpen && (
//         <div className="modal d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
//           <div className="modal-dialog">
//             <form className="modal-content" onSubmit={handleAddAddress}>
//               <div className="modal-header">
//                 <h5 className="modal-title">{editingAddressId ? "Edit Address" : "Add Address"}</h5>
//                 <button type="button" className="btn-close" onClick={() => {
//                   setIsAddModalOpen(false); setEditingAddressId(null);
//                   setNewAddress({
//                     name: "",
//                     address: "",
//                     city: "",
//                     state: "",
//                     zip: "",
//                     type: "home",
//                   });
//                   setErrors({});
//                 }}></button>
//               </div>
//               <div className="modal-body">
//                 <input
//                   className="form-control mb-2"
//                   placeholder="Address Name"
//                   value={newAddress.name}
//                   onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })} />
//                 <input
//                   className="form-control mb-2"
//                   placeholder="Street Address"
//                   required
//                   value={newAddress.address}
//                   onChange={(e) => setNewAddress({ ...newAddress, address: e.target.value })} />
//                 {errors.street && <div className="text-danger small">{errors.street}</div>}
//                 <input
//                   className="form-control mb-2"
//                   placeholder="City"
//                   required
//                   value={newAddress.city}
//                   onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
//                 {errors.city && <div className="text-danger small">{errors.city}</div>}
//                 <input
//                   className="form-control mb-2"
//                   placeholder="State"
//                   required
//                   value={newAddress.state}
//                   onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} />
//                 {errors.state && <div className="text-danger small">{errors.state}</div>}
//                 <input
//                   className="form-control mb-2"
//                   placeholder="Zip"
//                   required
//                   value={newAddress.zip}
//                   onChange={(e) => setNewAddress({ ...newAddress, zip: e.target.value })} />
//                 {errors.zip && <div className="text-danger small">{errors.zip}</div>}
//                 <select
//                   className="form-select"
//                   value={newAddress.type}
//                   onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value })}>
//                   <option value="home">Home</option>
//                   <option value="work">Work</option>
//                   <option value="other">Other</option>
//                 </select>
//               </div>
//               <div className="modal-footer">
//                 <button type="button" className="btn btn-outline-secondary" onClick={() => {
//                   setIsAddModalOpen(false); setEditingAddressId(null);
//                   setNewAddress({
//                     name: "",
//                     address: "",
//                     city: "",
//                     state: "",
//                     zip: "",
//                     type: "home",
//                   });
//                   setErrors({});
//                 }}>Cancel</button>
//                 <button type="submit" className="btn btn-success">{editingAddressId ? "Update Address" : "Save Address"}</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import axios from "axios";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AddressMap from "../assets/AddressMap.PNG";
import { useTranslation } from 'react-i18next';

const validStates = {
    "AL": "Alabama", "AK": "Alaska", "AZ": "Arizona", "AR": "Arkansas", "CA": "California",
    "CO": "Colorado", "CT": "Connecticut", "DE": "Delaware", "FL": "Florida", "GA": "Georgia",
    "HI": "Hawaii", "ID": "Idaho", "IL": "Illinois", "IN": "Indiana", "IA": "Iowa",
    "KS": "Kansas", "KY": "Kentucky", "LA": "Louisiana", "ME": "Maine", "MD": "Maryland",
    "MA": "Massachusetts", "MI": "Michigan", "MN": "Minnesota", "MS": "Mississippi", "MO": "Missouri",
    "MT": "Montana", "NE": "Nebraska", "NV": "Nevada", "NH": "New Hampshire", "NJ": "New Jersey",
    "NM": "New Mexico", "NY": "New York", "NC": "North Carolina", "ND": "North Dakota", "OH": "Ohio",
    "OK": "Oklahoma", "OR": "Oregon", "PA": "Pennsylvania", "RI": "Rhode Island", "SC": "South Carolina",
    "SD": "South Dakota", "TN": "Tennessee", "TX": "Texas", "UT": "Utah", "VT": "Vermont",
    "VA": "Virginia", "WA": "Washington", "WV": "West Virginia", "WI": "Wisconsin", "WY": "Wyoming"
};

export default function AddressesPage() {

    const [errors, setErrors] = useState({});
    const {t} = useTranslation();
    const buttonValue = "Sign Up";
    const token = localStorage.getItem("jwtToken");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        const userId = localStorage.getItem('userId');
        setIsLoggedIn(!!userId);

        const guestData = localStorage.getItem("guestAddresses");
        if (!userId && guestData) {
            const parsed = JSON.parse(guestData);
            setAddresses(parsed);
        }

        if (userId && token) {
          axios.get(`http://127.0.0.1:8000/api/address/${userId}`, {
              headers: { Authorization: `Bearer ${token}` }
          })
          .then(res => {
              if (res.data.length > 0) {
                  const addressesFromBackend = res.data.map((item, index) => ({
                      id: item.id || index + 1,
                      name: item.name || `${t('AddressPage.defaultAddressName')} ${index + 1}`,
                      address: item.street,
                      city: item.city,
                      state: item.state,
                      zip: item.zip_code,
                      type: item.type || t('AddressPage.defaultAddressType'),
                      isDefault: index === res.data.length - 1,
                  }));
                  setAddresses(addressesFromBackend);
              }
          })
        }
    }, [t, token]);


    const handleNextOrSave = () => {
        //console.log("this is the token " + token)
        if (isLoggedIn) {
            navigate('/dashboard');
        }
        else
        {
            navigate('/list');
        }
    }

    const navigate = useNavigate();

    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [editingAddressId, setEditingAddressId] = useState(null);
    const [newAddress, setNewAddress] = useState({
        name: "",
        address: "",
        city: "",
        state: "",
        zip: "",
        type: t('AddressPage.defaultAddressType'),
        user_id: parseInt(localStorage.getItem("userId")),
    });

    const [addresses, setAddresses] = useState([
        {
            id: 1,
            name: t('AddressPage.defaultAddressName'),
            address: "123 Main St",
            city: "San Francisco",
            state: "CA",
            zip: "94105",
            type: t('AddressPage.defaultAddressType'),
            isDefault: true,
        },
    ]);

    const validateInputs = () => {
        const errs = {};
        const stateInput = newAddress.state.trim();
        const stateInputUpper = stateInput.toUpperCase();

        if (!/^\d+\s[A-Za-z\s.'-]+$/.test(newAddress.address) || newAddress.address.split(" ").length < 3) {
            errs.street = t('AddressPage.validStreetError');
        }

        if (!/^[A-Za-z\s]+$/.test(newAddress.city)) {
            errs.city = t('AddressPage.validCityError');
        }

        if (!(validStates[stateInputUpper] || Object.values(validStates).some(name => name.toLowerCase() === stateInput.toLowerCase()))) {
            errs.state = t('AddressPage.validStateError');
        }

        if (!/^\d{5}$/.test(newAddress.zip)) {
            errs.zip = t('AddressPage.validZipError');
        }

        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleAddAddress = async (e) => {
        e.preventDefault();
        if (!validateInputs()) return;

        const payload = {
            street: newAddress.address.trim(),
            city: newAddress.city.trim(),
            state: newAddress.state.trim(),
            zip_code: newAddress.zip.trim(),
            user_id: newAddress.user_id
        };

        const fetchNearbyStores = async (zipCode) => {
            try {
                const geoRes = await axios.get("http://127.0.0.1:8000/api/geocodeNotLoggedIn", {
                    params: { zip_code: zipCode }
                });

                const { latitude, longitude } = geoRes.data;
                const storeRes = await axios.get("http://127.0.0.1:8000/api/storeSearchNotLoggedIn", {
                    params: { latitude, longitude }
                });

                const stores = storeRes.data.stores;
                // Store the stores with the zip code as the key
                const existingStores = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
                existingStores[zipCode] = stores;
                localStorage.setItem("guestStoresMap", JSON.stringify(existingStores));
                console.log("Fetched and saved guest stores for zip:", zipCode, stores);
            } catch (err) {
                console.error("Failed to fetch nearby stores:", err);
            }
        };

        if (!isLoggedIn) {
            const existing = JSON.parse(localStorage.getItem("guestAddresses") || "[]");

            let updatedList;
            if (editingAddressId !== null) {
                updatedList = existing.map((addr) =>
                    addr.id === editingAddressId ? { ...newAddress, id: editingAddressId } : addr
                );
            } else {

                const isDuplicate = existing.some(addr =>
                    addr.address === newAddress.address &&
                    addr.city === newAddress.city &&
                    addr.state === newAddress.state &&
                    addr.zip === newAddress.zip
                );
                if (!isDuplicate) {
                    const maxId = Math.max(0, ...existing.map(a => a.id || 0));
                    const newEntry = {
                        ...newAddress,
                        id: maxId + 1,
                        isDefault: existing.length === 0,
                    };
                    updatedList = [...existing.map(a => ({ ...a, isDefault: false })), newEntry];
                } else {
                    updatedList = existing;
                }
            }

            localStorage.setItem("guestAddresses", JSON.stringify(updatedList));
            setAddresses(updatedList);
            alert("Address saved locally!");
            await fetchNearbyStores(newAddress.zip);

            setIsAddModalOpen(false);
            setEditingAddressId(null);
            return;
        }


        // Logged-in user: call backend
        console.log("Submitting payload:", payload);
        try {
            const res = await axios.post("http://127.0.0.1:8000/api/address", payload, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            alert("This is error #1: " + res.data.message || "Address saved!");
            await fetchNearbyStores(newAddress.zip);

            const address_id = res.data.address_id;
            const user_id = parseInt(localStorage.getItem("userId"));

            try {
                await axios.post("http://127.0.0.1:8000/api/PostUserStores", null, {
                    params: { user_id, address_id },
                    headers: { Authorization: `Bearer ${token}` }
                });
                console.log("Posted stores to database");
            } catch (err) {
                console.log("Failed to post stores:", err);
            }

            if (editingAddressId !== null) {
                setAddresses((prev) =>
                    prev.map((addr) =>
                        addr.id === editingAddressId ? { ...addr, ...newAddress } : addr
                    )
                );
                setEditingAddressId(null);
            } else {
                const isFirst = addresses.length === 0;

                const newEntry = {
                    ...newAddress,
                    id: addresses.length ? addresses[addresses.length - 1].id + 1 : 1,
                    isDefault: isFirst,
                };

                const updated = isFirst
                    ? [newEntry]
                    : [...addresses.map((a) => ({ ...a, isDefault: false })), newEntry];

                setAddresses(updated);
            }

            setNewAddress({
                name: "",
                address: "",
                city: "",
                state: "",
                zip: "",
                type: t('AddressPage.defaultAddressType'),
                user_id: parseInt(localStorage.getItem("userId")),
            });

            setIsAddModalOpen(false);
            setErrors({});
        } catch (error) {
            console.error("Error saving address:", error);
            alert("This is the error #2: " + error?.response?.data?.detail || "Failed to save address.");
        }
    };



    const handleSetDefault = (id) => {
        setAddresses((prev) => prev.map((a) => ({...a, isDefault: a.id === id})));
    };

    const handleDeleteAddress = (id) => {
        if (!window.confirm(t('AddressPage.deleteConfirmation'))) return;

        const addressToDelete = addresses.find(a => a.id === id);
        const updated = addresses.filter((a) => a.id !== id);
        setAddresses(updated);

        if (!isLoggedIn) {
            localStorage.setItem("guestAddresses", JSON.stringify(updated));

            // Remove stores for this address's zip code
            if (addressToDelete) {
                const storesMap = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
                delete storesMap[addressToDelete.zip];
                localStorage.setItem("guestStoresMap", JSON.stringify(storesMap));
            }
        }
    };

    const handleEditAddress = (address) => {
        setEditingAddressId(address.id);
        setNewAddress({
            name: address.name,
            address: address.address,
            city: address.city,
            state: address.state,
            zip: address.zip,
            type: address.type,
        });
        setIsAddModalOpen(true);
    };

    return (
        <div className="container py-4">
            <h2>{t('AddressPage.title')}</h2>

            <div className="row mb-4">
                <div className="col-12 text-center">
                    <img src={AddressMap} alt="Map" className="img-fluid rounded-3" style={{maxHeight: "300px", width: "100%", objectFit: "cover", boxShadow: "0 4px 12px rgba(0, 0, 0, 0.2)"}}/>
                </div>
            </div>

            <div className="row mb-3">
                <div className="col-md-8 offset-md-4 text-end">
                    <button
                        className="btn btn-success"
                        onClick={() => {
                            setIsAddModalOpen(true);
                            setEditingAddressId(null);
                            setNewAddress({
                                name: "",
                                address: "",
                                city: "",
                                state: "",
                                zip: "",
                                type: t('AddressPage.defaultAddressType'),
                                user_id: parseInt(localStorage.getItem("userId")),
                            });
                            setErrors({});
                        }}
                    >
                        {t('AddressPage.addAddress')}
                    </button>

                </div>
            </div>

            <div className="row">
                <div className="col-md-8" style={{marginTop: "-47px"}}>
                    <div className="row">
                        {addresses.map((address) => (
                            <div className="col-md-6 col-lg-4 mb-4" key={address.id}>
                                <div className="card h-100">
                                    <div className="card-body shadow-sm">
                                        <h5 className="card-title">
                                            {address.name}{" "}
                                            {address.isDefault && (<span className="badge bg-success ms-2">{t('AddressPage.defaultAttribute')}</span>)}
                                        </h5>
                                        <p className="card-text">
                                            {address.address}
                                            <br />
                                            {address.city}, {address.state} {address.zip}
                                        </p>
                                        <div className="d-flex justify-content-between mt-3">
                                            <div className="btn-group">
                                                <button className="btn btn-outline-success btn-sm" onClick={() => handleSetDefault(address.id)}>{t('AddressPage.setDefaultButton')}</button>
                                                <button className="btn btn-outline-secondary btn-sm" onClick={() => handleEditAddress(address)}>{t('AddressPage.editButton')}</button>
                                            </div>
                                            <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteAddress(address.id)}>{t('AddressPage.deleteButton')}</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card shadow-sm p-4 mb-3" style={{ padding: "0.5rem" }}>
                        <h3 className="mb-4" style={{fontSize: "1.2rem", lineHeight: "1rem"}}>{t('AddressPage.incentiveHeader')}</h3>
                        <ul className="list-unstyled" style={{fontSize: "1.0rem", lineHeight: "1rem"}}>
                            <li className="mb-2">{t('AddressPage.incentive1')}</li>
                            <li className="mb-2">{t('AddressPage.incentive2')}</li>
                            <li className="mb-2">{t('AddressPage.incentive3')}</li>
                            <li className="mb-2">{t('AddressPage.incentive4')}</li>
                        </ul>
                        <p className="fw-semibold mt-3" style={{fontSize: "1.0rem"}}>{t('AddressPage.incentiveFooter')}</p>
                    </div>
                    <button className="btn btn-success w-100" onClick={handleNextOrSave}>{buttonValue}</button>
                </div>
            </div>

            {isAddModalOpen && (
                <div className="modal d-block" tabIndex="-1" style={{backgroundColor: "rgba(0, 0, 0, 0.5)"}}>
                    <div className="modal-dialog">
                        <form className="modal-content" onSubmit={handleAddAddress}>
                            <div className="modal-header">
                                <h5 className="modal-title">{editingAddressId ? "Edit Address" : "Add Address"}</h5>
                                <button type="button" className="btn-close" onClick={() => {setIsAddModalOpen(false); setEditingAddressId(null);
                                    setNewAddress({
                                        name: "",
                                        address: "",
                                        city: "",
                                        state: "",
                                        zip: "",
                                        type: t('AddressPage.defaultAddressType'),
                                    });
                                    setErrors({});
                                }}></button>
                            </div>
                            <div className="modal-body">
                                <input
                                    className="form-control mb-2"
                                    placeholder={t('AddressPage.addressMenuName')}
                                    value={newAddress.name}
                                    onChange={(e) => setNewAddress({...newAddress, name: e.target.value})}/>
                                <input
                                    className="form-control mb-2"
                                    placeholder={t('AddressPage.addressMenuStreet')}
                                    required
                                    value={newAddress.address}
                                    onChange={(e) => setNewAddress({...newAddress, address: e.target.value})}/>
                                {errors.street && <div className="text-danger small">{errors.street}</div>}
                                <input
                                    className="form-control mb-2"
                                    placeholder={t('AddressPage.addressMenuCity')}
                                    required
                                    value={newAddress.city}
                                    onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}/>
                                {errors.city && <div className="text-danger small">{errors.city}</div>}
                                <input
                                    className="form-control mb-2"
                                    placeholder={t('AddressPage.addressMenuState')}
                                    required
                                    value={newAddress.state}
                                    onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}/>
                                {errors.state && <div className="text-danger small">{errors.state}</div>}
                                <input
                                    className="form-control mb-2"
                                    placeholder={t('AddressPage.addressMenuZip')}
                                    required
                                    value={newAddress.zip}
                                    onChange={(e) => setNewAddress({...newAddress, zip: e.target.value})}/>
                                {errors.zip && <div className="text-danger small">{errors.zip}</div>}
                                <select
                                    className="form-select"
                                    value={newAddress.type}
                                    onChange={(e) => setNewAddress({...newAddress, type: e.target.value})}>
                                    <option value="home">{t('AddressPage.addressMenuHome')}</option>
                                    <option value="work">{t('AddressPage.addressMenuWork')}</option>
                                    <option value="other">{t('AddressPage.addressMenuOther')}</option>
                                </select>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-outline-secondary" onClick={() => {setIsAddModalOpen(false); setEditingAddressId(null);
                                    setNewAddress({
                                        name: "",
                                        address: "",
                                        city: "",
                                        state: "",
                                        zip: "",
                                        type: t('AddressPage.defaultAddressType'),
                                    });
                                    setErrors({});
                                }}>{t('AddressPage.cancelButton')}</button>
                                <button type="submit" className="btn btn-success">{editingAddressId ? t('AddressPage.addressMenuUpdate') : t('AddressPage.addressMenuSave')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}