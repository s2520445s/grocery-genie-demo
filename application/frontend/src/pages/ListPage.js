import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal, Button, Form } from "react-bootstrap";
import axios from 'axios';

export default function ListPage() {
  const navigate = useNavigate();
  const [buttonValue] = useState("Save & Next");

  const [lists, setLists] = useState([
    {
      name: "Groceries",
      items: [],
      reminders: { radius: "500", notificationsPerDay: "1", expiryDate: "" },
      isEditing: false,
    }
  ]);
  const [guestData, setGuestData] = useState([]); 
  const [expandedAddressId, setExpandedAddressId] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showItemModal, setShowItemModal] = useState(false);
  const [newItem, setNewItem] = useState({ category: "", name: "", quantity: "", priority: "3" });

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [userStores, setUserStores] = useState([]);
  const [selectedStoreId, setSelectedStoreId] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      navigate("/list");
      return;
    }

    // Get addresses
    axios.get(`http://localhost:8000/api/get_addresses?user_id=${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setAddresses(res.data))
    .catch(err => console.error("Failed to fetch addresses", err));
  }, [navigate]);

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const userId = localStorage.getItem("userId");

    if (selectedAddressId && token && userId) {
      axios.get(`http://localhost:8000/user_stores?user_id=${userId}&address_id=${selectedAddressId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(res => setUserStores(res.data))
      .catch(err => console.error("Failed to fetch stores", err));
    }
  }, [selectedAddressId]);

  const handleNextOrSave = async () => {
    const token = localStorage.getItem('jwtToken');
    const userId = localStorage.getItem('userId');
    if (!token || !userId) return navigate('/address');

    const currentList = lists[selectedIndex];
    const priorityMap = { "1": "low", "2": "medium", "3": "low" };
    const payload = {
      list_name: currentList.name,
      category: "General",
      user_id: parseInt(userId),
      shared: false,
      notification_radius: parseInt(currentList.reminders.radius),
      notifications_per_day: parseInt(currentList.reminders.notificationsPerDay),
      expiry_date: currentList.reminders.expiryDate || null,
      items: currentList.items.map(item => ({
        item_name: item.name,
        quantity: parseInt(item.quantity),
        priority: priorityMap[item.priority],
        category: item.category || null
      }))
    };

    try {
      const res = await axios.post("http://localhost:8000/api/lists", payload, {
        headers: { Authorization: `Bearer ${token}` }
      });
      navigate('/dashboard');
    } catch (err) {
      console.error("Error saving list:", err);
      alert("Failed to save list. Please try again.");
    }
  };

  const handleAddItem = () => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items.push({ ...newItem, id: Date.now() });
    setLists(updatedLists);
    setNewItem({ category: "", name: "", quantity: "", priority: "3" });
    setShowItemModal(false);
  };

  const handleRemoveItem = (itemId) => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items = updatedLists[selectedIndex].items.filter(item => item.id !== itemId);
    setLists(updatedLists);
  };

  const handleAddList = () => {
    const newList = {
      name: `List ${lists.length + 1}`,
      items: [],
      reminders: { radius: "500", notificationsPerDay: "1", expiryDate: "" },
      isEditing: false,
    };
    setLists([...lists, newList]);
    setSelectedIndex(lists.length);
  };

  const handleSelectList = (index) => setSelectedIndex(index);

  const handleRemoveList = (index) => {
    if (lists.length > 1) {
      const updatedLists = lists.filter((_, i) => i !== index);
      setLists(updatedLists);
      if (selectedIndex === index) setSelectedIndex(0);
      else if (selectedIndex > index) setSelectedIndex(selectedIndex - 1);
    }
  };

  const saveEdit = (index, newName) => {
    const updatedLists = [...lists];
    updatedLists[index].name = newName;
    updatedLists[index].isEditing = false;
    setLists(updatedLists);
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3">
          {/* Address Dropdown */}
          <div className="mb-3">
            <label className="form-label">Select Address</label>
            <select
              className="form-select"
              value={selectedAddressId || ""}
              onChange={(e) => setSelectedAddressId(e.target.value)}
            >
              <option value="" disabled>Select an address</option>
              {addresses.map(addr => (
                <option key={addr.address_id} value={addr.address_id}>
                  {addr.street}, {addr.city}
                </option>
              ))}
            </select>
          </div>

          {/* Store Dropdown */}
          {selectedAddressId && (
            <div className="mb-4">
              <label className="form-label">Select Store</label>
              <select
                className="form-select"
                value={selectedStoreId || ""}
                onChange={(e) => setSelectedStoreId(e.target.value)}
              >
                <option value="" disabled>Select a store</option>
                {userStores.map(store => (
                  <option key={store.store_id} value={store.store_id}>
                    {store.store_name} (Rating: {store.yelp_rating || "N/A"})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Lists */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5>Your Lists</h5>
            <button className="btn btn-sm btn-success" onClick={handleAddList}>+ New List</button>
          </div>
          <div className="list-group btn-success">
            {lists.map((list, index) => (
              <div
                key={index}
                className={`list-group-item list-group-item-action ${
                  index === selectedIndex ? "bg-success text-white" : ""
                }`}
                onClick={() => handleSelectList(index)}
              >
                <div className="btn-success d-flex justify-content-between align-items-center">
                  <span>{list.name}</span>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveList(index);
                    }}
                  >×</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Panel */}
        <div className="col-md-9">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">{lists[selectedIndex].name}</h5>
              <button className="btn btn-success" onClick={() => setShowItemModal(true)}>+ Add Item</button>
            </div>
            <div className="card-body">
              {lists[selectedIndex].items.length === 0 ? (
                <div className="text-center py-5">
                  <h5 className="mt-3">No items in this list</h5>
                  <p className="text-muted">Click "Add Item" to get started</p>
                </div>
              ) : (
                <table className="table">
                  <thead>
                    <tr>
                      <th>Priority</th>
                      <th>Category</th>
                      <th>Item</th>
                      <th>Quantity</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lists[selectedIndex].items
                      .sort((a, b) => a.priority - b.priority)
                      .map((item) => (
                        <tr key={item.id}>
                          <td><span className={`badge ${
                            item.priority === "1" ? "bg-danger" :
                            item.priority === "2" ? "bg-warning" : "bg-info"
                          }`}>{item.priority === "1" ? "High" : item.priority === "2" ? "Medium" : "Low"}</span></td>
                          <td>{item.category || "-"}</td>
                          <td>{item.name}</td>
                          <td>{item.quantity || "-"}</td>
                          <td><button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveItem(item.id)}>Remove</button></td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>

          {/* Reminder Settings */}
          <div className="card mt-4">
            <div className="card-header"><h5 className="mb-0">Reminder Settings</h5></div>
            <div className="card-body">
              <label className="form-label">Notification Radius (feet)</label>
              <input type="range" className="form-range" min="100" max="5000" step="100"
                value={lists[selectedIndex].reminders.radius}
                onChange={(e) => {
                  const updatedLists = [...lists];
                  updatedLists[selectedIndex].reminders.radius = e.target.value;
                  setLists(updatedLists);
                }}
              />
              <div className="text-center">{lists[selectedIndex].reminders.radius} ft</div>

              <label className="form-label mt-3">Notifications Per Day</label>
              <input type="number" className="form-control" min="1" max="10"
                value={lists[selectedIndex].reminders.notificationsPerDay}
                onChange={(e) => {
                  const value = parseInt(e.target.value, 10);
                  if (!isNaN(value) && value >= 1) {
                    const updatedLists = [...lists];
                    updatedLists[selectedIndex].reminders.notificationsPerDay = value.toString();
                    setLists(updatedLists);
                  }
                }}
              />

              <label className="form-label mt-3">Expiry Date</label>
              <input type="date" className="form-control"
                value={lists[selectedIndex].reminders.expiryDate}
                onChange={(e) => {
                  const updatedLists = [...lists];
                  updatedLists[selectedIndex].reminders.expiryDate = e.target.value;
                  setLists(updatedLists);
                }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Add Item Modal */}
      <Modal show={showItemModal} onHide={() => setShowItemModal(false)}>
        <Modal.Header closeButton><Modal.Title>Add New Item</Modal.Title></Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group><Form.Label>Category</Form.Label>
              <Form.Select value={newItem.category} onChange={(e) => setNewItem({...newItem, category: e.target.value})}>
                <option>Dairy</option><option>Fruits</option><option>Vegetables</option><option>Meat</option>
                <option>Frozen</option><option>Canned Goods</option><option>Bread & Bakery</option>
              </Form.Select>
            </Form.Group>
            <Form.Group><Form.Label>Item Name</Form.Label>
              <Form.Control value={newItem.name} onChange={(e) => setNewItem({...newItem, name: e.target.value})} />
            </Form.Group>
            <Form.Group><Form.Label>Quantity</Form.Label>
              <Form.Control type="number" value={newItem.quantity} onChange={(e) => {
                const value = Math.min(100, Math.max(1, parseInt(e.target.value) || ""));
                setNewItem({...newItem, quantity: value });
              }} />
            </Form.Group>
            <Form.Group><Form.Label>Priority</Form.Label>
              <Form.Select value={newItem.priority} onChange={(e) => setNewItem({...newItem, priority: e.target.value})}>
                <option value="1">High</option><option value="2">Medium</option><option value="3">Low</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowItemModal(false)}>Cancel</Button>
          <Button variant="success" onClick={handleAddItem}>Add Item</Button>
        </Modal.Footer>
      </Modal>

      {/* Save Button */}
      <button className="btn btn-success position-fixed bottom-0 end-0 m-3" style={{ zIndex: 1000 }} onClick={handleNextOrSave}>
        {buttonValue}
      </button>
    </div>
  );
}
