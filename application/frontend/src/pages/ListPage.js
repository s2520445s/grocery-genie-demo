import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

export default function ListPage() {
  const [lists, setLists] = useState([
    {
      name: "List One",
      items: ["", "", ""],
      reminders: { radius: "", email: "", frequency: "" },
      isEditing: false,
    },
    {
      name: "List Two",
      items: ["", ""],
      reminders: { radius: "", email: "", frequency: "" },
      isEditing: false,
    },
  ]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [editedName, setEditedName] = useState("");

  const handleItemChange = (index, value) => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items[index] = value;
    setLists(updatedLists);
  };

  const handleReminderChange = (field, value) => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].reminders[field] = value;
    setLists(updatedLists);
  };

  const handleAddList = () => {
    const newList = {
      name: `List ${lists.length + 1}`,
      items: [""],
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
              <div className="card-body d-flex justify-content-between align-items-center py-2">
                <div onClick={() => setSelectedIndex(index)} className="flex-grow-1">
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
              </div>
            </div>
          ))}
          <button className="btn btn-success mt-3 w-100" onClick={handleAddList}>
            + Add List
          </button>
        </div>

        {/* Middle Column - Items */}
        <div className="col-5">
          <h5>Items</h5>
          <div className="card p-3">
            {lists[selectedIndex].items.map((item, index) => (
              <input
                key={index}
                type="text"
                className="form-control mb-2"
                placeholder={`Item ${index + 1}`}
                value={item}
                onChange={(e) => handleItemChange(index, e.target.value)}
              />
            ))}
            <button
              className="btn btn-outline-primary"
              onClick={() => {
                const updatedLists = [...lists];
                updatedLists[selectedIndex].items.push("");
                setLists(updatedLists);
              }}
            >
              + Add Item
            </button>
          </div>
        </div>

        {/* Right Column - Reminders */}
        <div className="col-4">
          <h5>Reminders</h5>
          <div className="card p-3">
            <div className="mb-3">
              <label className="form-label">Radius</label>
              <input
                type="text"
                className="form-control"
                value={lists[selectedIndex].reminders.radius}
                onChange={(e) => handleReminderChange("radius", e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={lists[selectedIndex].reminders.email}
                onChange={(e) => handleReminderChange("email", e.target.value)}
              />
            </div>
            <div>
              <label className="form-label">Frequency</label>
              <input
                type="text"
                className="form-control"
                value={lists[selectedIndex].reminders.frequency}
                onChange={(e) => handleReminderChange("frequency", e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
