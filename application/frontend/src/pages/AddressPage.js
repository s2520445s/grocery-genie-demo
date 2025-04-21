import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function AddressesPage() {
  const navigate = useNavigate();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    type: "home",
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "Home",
      address: "123 Main St",
      city: "San Francisco",
      state: "CA",
      zip: "94105",
      type: "home",
      isDefault: true,
    },
  ]);

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.address.trim()) return;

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
    setNewAddress({
      name: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      type: "home",
    });
    setIsAddModalOpen(false);
  };

  const handleSetDefault = (id) => {
    setAddresses((prev) => prev.map((a) => ({...a, isDefault: a.id === id})));
  };

  const handleDeleteAddress = (id) => {
    if (!window.confirm("Are you sure you want to delete this address?")) return;
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className="container py-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Addresses</h2>
        <button className="btn btn-success" onClick={() => setIsAddModalOpen(true)}>+ Add Address</button>
      </div>

      <div className="row">
        {addresses.map((address) => (
          <div className="col-md-6 col-lg-4 mb-4" key={address.id}>
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">
                  {address.name}{" "}
                  {address.isDefault && (<span className="badge bg-success ms-2">Default</span>)}
                </h5>
                <p className="card-text">
                  {address.address}
                  <br />
                  {address.city}, {address.state} {address.zip}
                </p>
                <div className="d-flex justify-content-between mt-3">
                  <button className="btn btn-outline-success btn-sm" onClick={() => handleSetDefault(address.id)}>Set as Default</button>
                  <button className="btn btn-outline-danger btn-sm" onClick={() => handleDeleteAddress(address.id)}>Delete</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isAddModalOpen && (
        <div className="modal d-block" tabIndex="-1" style={{backgroundColor: "rgba(0, 0, 0, 0.5)"}}>
          <div className="modal-dialog">
            <form className="modal-content" onSubmit={handleAddAddress}>
              <div className="modal-header">
                <h5 className="modal-title">Add Address</h5>
                <button type="button" className="btn-close" onClick={() => setIsAddModalOpen(false)}></button>
              </div>
              <div className="modal-body">
                <input
                  className="form-control mb-2"
                  placeholder="Address Name"
                  value={newAddress.name}
                  onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}/>
                <input
                  className="form-control mb-2"
                  placeholder="Street Address"
                  required
                  value={newAddress.address}
                  onChange={(e) => setNewAddress({...newAddress, address: e.target.value})}/>
                <input
                  className="form-control mb-2"
                  placeholder="City"
                  required
                  value={newAddress.city}
                  onChange={(e) => setNewAddress({...newAddress, city: e.target.value})}/>
                <input
                  className="form-control mb-2"
                  placeholder="State"
                  required
                  value={newAddress.state}
                  onChange={(e) => setNewAddress({...newAddress, state: e.target.value})}/>
                <input
                  className="form-control mb-2"
                  placeholder="Zip"
                  required
                  value={newAddress.zip}
                  onChange={(e) => setNewAddress({...newAddress, zip: e.target.value})}/>
                <select
                  className="form-select"
                  value={newAddress.type}
                  onChange={(e) => setNewAddress({...newAddress, type: e.target.value})}>
                  <option value="home">Home</option>
                  <option value="work">Work</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-outline-secondary" onClick={() => setIsAddModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-success">Save Address</button>
              </div>
            </form>
          </div>
        </div>
      )}
      <button className="btn btn-success position-fixed" style={{bottom: "20px", right: "20px", zIndex: 1000 }} onClick={() => navigate("/signup")}>Next</button>
    </div>
  );
}
