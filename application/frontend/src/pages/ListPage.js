import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function ListPage() {

  const token = localStorage.getItem('jwtToken');
  const [buttonValue,setButtonValue] = useState("Save & Next");
  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (token) {
      setButtonValue("Save");
    } else {
      setButtonValue("Save & Next");
    }
  }, []);

  const handleNextOrSave = () => {
    const token = localStorage.getItem('jwtToken');
    if (!token) {
      navigate('/address');
    } else {
      navigate('/dashboard');
    }
  };

  const navigate = useNavigate();
  const [value, setValue] = useState(50);
  const [lists, setLists] = useState([
    {
      name: "List One",
      items: [{ category: "", name: "", quantity: "" }],
      reminders: { radius: "", priority: "", notifications: "", expiryDate: "" },
      isEditing: false,
    },
    {
      name: "List Two",
      items: [{ category: "", name: "", quantity: "" }],
      reminders: { radius: "", priority: "", notifications: "", expiryDate: "" },
      isEditing: false,
    },
    {
      name: "List Three",
      items: [{ category: "", name: "", quantity: "" }],
      reminders: { radius: "", priority: "", notifications: "", expiryDate: "" },
      isEditing: false,
    },
  ]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [editedName, setEditedName] = useState("");

  const handleItemChange = (index, field, value) => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items[index][field] = value;
    setLists(updatedLists);
  };

  const resetReminders = () => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].reminders = {
      radius: "500", 
      email: "",
      frequency: "",
    };
    setLists(updatedLists);
  };
  

  const handleReminderChange = (field, value) => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].reminders[field] = value;
    setLists(updatedLists);
  };

  const handleAddItem = () => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items.push({
      category: "",
      name: "",
      quantity: "",
    });
    setLists(updatedLists);
  };

  const handleRemoveItem = (itemIndex) => {
    const updatedLists = [...lists];
    if (lists[selectedIndex].items.length > 1) {
      updatedLists[selectedIndex].items.splice(itemIndex, 1);
      setLists(updatedLists);
    }
  };

  const handleRemoveList = (itemIndex) => {
    if (lists.length > 1) {
      const updatedLists = [...lists];
      updatedLists.splice(itemIndex, 1);

      const newSelectedIndex =
        selectedIndex === itemIndex
          ? 0
          : selectedIndex > itemIndex
          ? selectedIndex - 1
          : selectedIndex;

      setLists(updatedLists);
      setSelectedIndex(newSelectedIndex);
    }
  };

  const handleAddList = () => {
    const newList = {
      name: `List ${lists.length + 1}`,
      items: [{ category: "", name: "", quantity: "" }],
      reminders: { radius: "", email: "", frequency: "" },
      isEditing: false,
    };
    setLists([...lists, newList]);
  };

  const toggleEdit = (index) => {
    const updatedLists = lists.map((list, i) =>
      i === index ? { ...list, isEditing: true } : list
    );
    setEditedName(lists[index].name);
    setLists(updatedLists);
  };

  const saveEdit = (index) => {
    const updatedLists = [...lists];
    updatedLists[index].name = editedName;
    updatedLists[index].isEditing = false;
    setLists(updatedLists);
  };

  const handleSelectList = (index) => {
    setSelectedIndex(index);
    if (lists[index].items.length === 0) {
      const updatedLists = [...lists];
      updatedLists[index].items.push({ category: "", name: "", quantity: "" });
      setLists(updatedLists);
    }
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Left Column - Lists */}
        <div className="col-3">
          <h5>Lists</h5>
          {lists.map((list, index) => (
            <div
              key={index}
              className={`card mb-2 ${
                index === selectedIndex ? "border-primary" : ""
              }`}
              style={{ cursor: "pointer" }}
            >
              <div className="card-body d-flex justify-content-between align-items-center py-2 pe-5">
                <div
                  onClick={() => handleSelectList(index)}
                  className="flex-grow-1"
                >
                  {list.isEditing ? (
                    <input
                      type="text"
                      className="form-control"
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    list.name
                  )}
                </div>
                {list.isEditing ? (
                  <button
                    className="btn btn-sm btn-success ms-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      saveEdit(index);
                    }}
                  >
                    Save
                  </button>
                ) : (
                  <button
                    className="btn btn-sm btn-outline-secondary ms-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleEdit(index);
                    }}
                  >
                    Edit
                  </button>
                )}
                <button
                  className="btn btn-sm position-absolute top-0 end-0 m-2"
                  onClick={() => handleRemoveList(index)}
                >
                  🗑
                </button>
              </div>
            </div>
          ))}
          <button className="btn btn-success mt-3 w-100" onClick={handleAddList}>
            + Add List
          </button>
        </div>



{/* ------------------------------------------------------------------------------------------- */}








        {/* Middle Column - Items */}
        <div className="col-5">
          <h5>Items</h5>
          <div className="card p-3">
            {lists[selectedIndex].items.map((item, index) => (
              <div key={index} className="mb-3 border p-2 rounded position-relative">
                <div className="input-group mb-2">
                  <select
                    className="form-select"
                    value={item.category}
                    onChange={(e) =>
                      handleItemChange(index, "category", e.target.value)
                    }
                  >
                    <option value="">Choose Category</option>
                    <option value="Dairy">Dairy</option>
                    <option value="Fruits">Fruits</option>
                    <option value="Vegetables">Vegetables</option>
                    <option value="Bread & Bakery">Bread & Bakery</option>
                    <option value="Grains & Pasta">Grains & Pasta</option>
                    <option value="Beans & Lentils">Beans & Lentils</option>
                    <option value="Beverages">Beverages</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Item Name"
                  value={item.name}
                  onChange={(e) =>
                    handleItemChange(index, "name", e.target.value)
                  }
                />
                <input
                  type="number"
                  className="form-control"
                  placeholder="Item Quantity"
                  value={item.quantity}
                  onChange={(e) =>
                    handleItemChange(index, "quantity", e.target.value)
                  }
                />
                <button
                  className="btn btn-sm position-absolute top-0 end-0 m-2"
                  onClick={() => handleRemoveItem(index)}
                >
                  🗑
                </button>
              </div>
            ))}
            <button className="btn btn-success mt-2 w-100" onClick={handleAddItem}>
              + Add Item
            </button>
          </div>
        </div>





{/* ------------------------------------------------------------------------------------------- */}





        {/* Right Column - Reminders */}
        <div className="col-4">
          <h5>Reminders</h5>
          <p>(All values are optional)</p>
          <div className="card p-3">
            <div className="mb-3">
              <label className="form-label">Radius (Default: 500ft)</label>
              <input
                type="range"
                className="form-range"
                min="100"
                max="5000"
                step="100"
                value={lists[selectedIndex].reminders.radius || 500}
                onChange={(e) => handleReminderChange("radius", e.target.value)}
              />
              <small>{lists[selectedIndex].reminders.radius || 500} ft</small>
            </div>

            <div className="mb-3">
              <label className="form-label">
                Priority of the List (Low Number = High Priority)
              </label>
              <select
                className="form-select"
                value={lists[selectedIndex].reminders.priority || ""}
                onChange={(e) => handleReminderChange("priority", e.target.value)}
              >
                <option value="">Choose Priority</option>
                <option value="1">Priority 1</option>
                <option value="2">Priority 2</option>
                <option value="3">Priority 3</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Notifications per Day</label>
              <input
                type="number"
                className="form-control"
                min="1"
                max="10"
                value={lists[selectedIndex].reminders.notificationsPerDay || ""}
                onChange={(e) =>
                  handleReminderChange("notificationsPerDay", e.target.value)
                }
              />
            </div>

            <div className="mb-3">
              <label className="form-label">List Expiry Date</label>
              <input
                type="date"
                className="form-control"
                value={lists[selectedIndex].reminders.expiryDate || ""}
                onChange={(e) =>
                  handleReminderChange("expiryDate", e.target.value)
                }
              />
            </div>
            <button
            className="btn btn-success w-100 mt-3"
            onClick={() => resetReminders()}
            >
            Reset Reminders
            </button>

          </div>
        </div>
      </div>
      <button className="btn btn-success position-fixed" style={{bottom: "20px", right: "20px", zIndex: 1000 }} onClick={handleNextOrSave}>{buttonValue}</button>
    </div>
  );
}
