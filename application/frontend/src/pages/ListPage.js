import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal, Button, Form } from "react-bootstrap";
import { useTranslation } from 'react-i18next';
import axios from 'axios';

export default function ListPage() {
    const navigate = useNavigate();
    const {t} = useTranslation();
    const [buttonValue] = useState(t('ListPage.nextButton'));

    const [lists, setLists] = useState([
        {
            name: t('ListPage.listNameDefault'),
            items: [],
            reminders: { radius: "500", notificationsPerDay: "1", expiryDate: "" },
            isEditing: false,
        }
    ]);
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
            // Guest user - get addresses from local storage
            const guestAddresses = JSON.parse(localStorage.getItem("guestAddresses") || "[]");
            setAddresses(guestAddresses.map((addr, index) => ({
                address_id: index + 1,
                street: addr.address,
                city: addr.city,
                state: addr.state,
                zip: addr.zip
            })));
            return;
        }

        // Logged-in user - get addresses from API
        axios.get(`http://localhost:8000/api/get_addresses?user_id=${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(response => setAddresses(response.data))
            .catch(err => console.error("Failed to fetch addresses", err));
    }, []);

    useEffect(() => {
        if (!selectedAddressId) {
            setUserStores([]); // Clear stores when no address is selected
            return;
        }

        const token = localStorage.getItem("jwtToken");
        const userId = localStorage.getItem("userId");

        if (!token || !userId) {
            // Guest user - get stores from local storage
            const selectedAddress = addresses.find(addr => addr.address_id === parseInt(selectedAddressId));
            if (!selectedAddress) {
                setUserStores([]);
                return;
            }

            // Get stores for the selected address's zip code
            const storesMap = JSON.parse(localStorage.getItem("guestStoresMap") || "{}");
            const stores = storesMap[selectedAddress.zip] || [];
            console.log('Selected Address:', selectedAddress);
            console.log('Stores for zip', selectedAddress.zip, ':', stores);

            setUserStores(stores.map((store, index) => ({
                store_id: index + 1,
                store_name: store.name,
                yelp_rating: store.rating,
                address: store.location?.address1
            })));
            return;
        }

        // Logged-in user - get stores from API
        axios.get(`http://localhost:8000/user_stores?user_id=${userId}&address_id=${selectedAddressId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(response => setUserStores(response.data))
            .catch(err => {
                console.error("Failed to fetch stores", err);
                setUserStores([]); // Clear stores on error
            });
    }, [selectedAddressId, addresses]);

    // Load user's lists when component mounts
    useEffect(() => {
        const token = localStorage.getItem('jwtToken');
        const userId = localStorage.getItem('userId');

        if (!token || !userId) {
            return;
        }

        axios.get(`http://localhost:8000/api/lists/user/${userId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(response => {
                if (response.data && response.data.length > 0) {
                    const formattedLists = response.data.map(list => ({
                        list_id: list.list_id,
                        name: list.list_name,
                        items: list.items.map(item => ({
                            id: item.item_id,
                            name: item.item_name,
                            quantity: item.quantity.toString(),
                            priority: item.priority === "high" ? "1" : item.priority === "medium" ? "2" : "3",
                            category: item.category || ""
                        })),
                        reminders: {
                            radius: list.notification_radius.toString(),
                            notificationsPerDay: list.notifications_per_day.toString(),
                            expiryDate: list.expiry_date || ""
                        },
                        isEditing: false
                    }));
                    setLists(formattedLists);
                }
            })
            .catch(err => console.error("Failed to fetch lists:", err));
    }, []);
    const handleNext = () => {
        const token = localStorage.getItem('jwtToken');
        const userId = localStorage.getItem('userId');

        if (!token || !userId) {
            navigate('/signup');
            return;
        }

        navigate('/dashboard');
    };

    const handleAddItem = async () => {
        const token = localStorage.getItem('jwtToken');
        const userId = localStorage.getItem('userId');

        if (!token || !userId) {
            navigate('/signup');
            return;
        }

        const updatedLists = [...lists];
        const currentList = updatedLists[selectedIndex];
        const newItemWithId = { ...newItem, id: Date.now() };
        currentList.items.push(newItemWithId);
        setLists(updatedLists);

        const priorityMap = { "1": "high", "2": "medium", "3": "low" };
        const payload = {
            list_name: currentList.name,
            category: "General",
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
            if (currentList.list_id) {
                // Update existing list
                await axios.put(`http://localhost:8000/api/lists/${currentList.list_id}`, payload, {
                    headers: { Authorization: `Bearer ${token}` }
                });
            } else {
                // Create new list
                const response = await axios.post("http://localhost:8000/api/lists", {
                    ...payload,
                    user_id: parseInt(userId),
                    shared: false
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });

                // Update the list_id in our state
                if (response.data && response.data.list_id) {
                    updatedLists[selectedIndex].list_id = response.data.list_id;
                    setLists(updatedLists);
                }
            }
        } catch (err) {
            console.error("Error saving list:", err);
            alert("Failed to save list. Please try again.");
        }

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
            name: `${t('ListPage.listName')} ${lists.length + 1}`,
            items: [],
            reminders: { radius: "500", notificationsPerDay: "1", expiryDate: "" },
            isEditing: false,
        };
        setLists([...lists, newList]);
        setSelectedIndex(lists.length);
    };

    const handleSelectList = (index) => setSelectedIndex(index);

    const handleRemoveList = async (index) => {
        if (lists.length > 1) {
            const token = localStorage.getItem('jwtToken');
            const list = lists[index];

            try {
                if (list.list_id) {
                    await axios.delete(`http://localhost:8000/api/lists/${list.list_id}`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                }

                const updatedLists = lists.filter((_, i) => i !== index);
                setLists(updatedLists);
                if (selectedIndex === index) setSelectedIndex(0);
                else if (selectedIndex > index) setSelectedIndex(selectedIndex - 1);
            } catch (err) {
                console.error("Failed to delete list:", err);
                alert("Failed to delete list. Please try again.");
            }
        }
    };



    return (
        <div className="container-fluid mt-4">
            <div className="row">
                {/* Left Sidebar */}
                <div className="col-md-3">
                    {/* Address Dropdown */}
                    <div className="mb-3">
                        <label className="form-label">{t('ListPage.selectAddress')}</label>
                        <select
                            className="form-select"
                            value={selectedAddressId || ""}
                            onChange={(e) => setSelectedAddressId(e.target.value)}
                        >
                            <option value="" disabled>{t('ListPage.selectAnAddress')}</option>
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
                            <label className="form-label">{t('ListPage.selectStore')}</label>
                            <select
                                className="form-select"
                                value={selectedStoreId || ""}
                                onChange={(e) => setSelectedStoreId(e.target.value)}
                            >
                                <option value="" disabled>{t('ListPage.selectAStore')}</option>
                                {[...userStores]
                                    .sort((a, b) => (b.yelp_rating || 0) - (a.yelp_rating || 0))
                                    .map(store => (
                                        <option key={store.store_id} value={store.store_id}>
                                            {store.store_name} ({t('ListPage.rating')} {store.yelp_rating || "N/A"})
                                        </option>
                                    ))}
                            </select>
                        </div>
                    )}

                    {/* Lists */}
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <h5>{t('ListPage.title')}</h5>
                        <button className="btn btn-sm btn-success" onClick={handleAddList}>{t('ListPage.addList')}</button>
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
                            <button className="btn btn-success" onClick={() => setShowItemModal(true)}>{t('ListPage.addItem')}</button>
                        </div>
                        <div className="card-body">
                            {lists[selectedIndex].items.length === 0 ? (
                                <div className="text-center py-5">
                                    <h5 className="mt-3">{t('ListPage.itemHeader')}</h5>
                                    <p className="text-muted">{t('ListPage.itemDescription')}</p>
                                </div>
                            ) : (
                                <table className="table">
                                    <thead>
                                    <tr>
                                        <th>{t('ListPage.groceryMenuPriority')}</th>
                                        <th>{t('ListPage.groceryMenuCategory')}</th>
                                        <th>{t('ListPage.groceryMenuItem')}</th>
                                        <th>{t('ListPage.groceryMenuQuantity')}</th>
                                        <th>{t('ListPage.groceryMenuActions')}</th>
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
                                                }`}>{item.priority === "1" ? t('ListPage.groceryMenuPriorityHigh') : item.priority === "2" ? t('ListPage.groceryMenuPriorityMedium') : t('ListPage.groceryMenuPriorityLow')}</span></td>
                                                <td>{item.category || "Dairy"}</td>
                                                <td>{item.name}</td>
                                                <td>{item.quantity || "-"}</td>
                                                <td><button className="btn btn-sm btn-outline-danger" onClick={() => handleRemoveItem(item.id)}>{t('ListPage.groceryMenuRemove')}</button></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* Reminder Settings */}
                    <div className="card mt-4">
                        <div className="card-header"><h5 className="mb-0">{t('ListPage.reminderSettings')}</h5></div>
                        <div className="card-body">
                            <label className="form-label">{t('ListPage.notificationRadius')}</label>
                            <input type="range" className="form-range" min="100" max="5000" step="100"
                                   value={lists[selectedIndex].reminders.radius}
                                   onChange={(e) => {
                                       const updatedLists = [...lists];
                                       updatedLists[selectedIndex].reminders.radius = e.target.value;
                                       setLists(updatedLists);
                                   }}
                            />
                            <div className="text-center">{lists[selectedIndex].reminders.radius} {t('ListPage.notifRadiusUnit')}</div>

                            <label className="form-label mt-3">{t('ListPage.notifPerDay')}</label>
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

                            <label className="form-label mt-3">{t('ListPage.expireDate')}</label>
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
  `                      <Form.Group className="mb-3">
                          <Form.Label>Category</Form.Label>
                          <Form.Select 
                            value={newItem.category}
                            onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                          >
                            <option value="Dairy">Dairy</option>
                            <option value="Fruits">Fruits</option>
                            <option value="Vegetables">Vegetables</option>
                            <option value="Bread & Bakery">Bread & Bakery</option>
                            <option value="Meat">Meat</option>
                            <option value="Frozen">Frozen</option>
                            <option value="Canned Goods">Canned Goods</option>
                            <option value="Dry Goods">Dry Goods</option>
                            <option value="Other">Other</option>
                          </Form.Select>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Item Name</Form.Label>
                            <Form.Control value={newItem.name} placeholder="Item Name (e.g. Milk)" onChange={(e) => setNewItem({...newItem, name: e.target.value})} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Quantity</Form.Label>
                            <Form.Control type="number" value={newItem.quantity} placeholder="Quantity (e.g. 1, 2, 3, etc...)" onChange={(e) => {
                                const value = Math.min(100, Math.max(1, parseInt(e.target.value) || ""));
                                setNewItem({...newItem, quantity: value });
                            }} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Priority</Form.Label>
                            <p>(e.g. the higher the priority the more important the item)</p>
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
            <button className="btn btn-success position-fixed bottom-0 end-0 m-3" style={{ zIndex: 1000 }} onClick={handleNext}>
                {buttonValue}
            </button>
        </div>
    );
}