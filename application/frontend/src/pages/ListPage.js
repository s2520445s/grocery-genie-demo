// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { Modal, Button, Form } from "react-bootstrap";
// import { useTranslation } from 'react-i18next';
// import axios from 'axios';

// export default function ListPage() {
//   const navigate = useNavigate();
//   const {t} = useTranslation();
//   //const token = localStorage.getItem('jwtToken');
//   const [buttonValue] = useState("Save & Next");
//   const [showItemModal, setShowItemModal] = useState(false);
  
//   const [newItem, setNewItem] = useState({
//     category: "",
//     name: "",
//     quantity: "",
//     priority: "low" // Default to low priority
//   });

//   useEffect(() => {
//     const fetchLists = async () => {
//       const token = localStorage.getItem('jwtToken');
//       const userId = localStorage.getItem('userId');

//       try {
//         const res = await axios.get(`http://localhost:8000/api/lists/user/${userId}`, {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         });

//         const loadedLists = res.data.map(list => ({
//           list_id: list.list_id,
//           name: list.list_name,
//           items: list.items.map(item => ({
//             id: item.item_name,
//             name: item.item_name,
//             quantity: item.quantity,
//             priority: item.priority === 'high' ? "1" : item.priority === 'medium' ? "2" : "3",
//             category: item.category
//           })),
//           reminders: {
//             radius: list.notification_radius?.toString() || "500",
//             notificationsPerDay: list.notifications_per_day?.toString() || "1",
//             expiryDate: list.expiry_date || ""
//           },
//           isEditing: false
//         }));

//         setLists(loadedLists);
//       } catch (err) {
//         console.error("Failed to load user lists:", err);
//       }
//     };

//     fetchLists();
//   }, []);


//   const handleNextOrSave = async () => {
//     const token = localStorage.getItem('jwtToken');
//     const userId = localStorage.getItem('userId');

//     if (!token || !userId) {
//       alert("User not logged in. Redirecting to address page...");
//       return navigate('/address');
//     }

//     const currentList = lists[selectedIndex];

//     if (!currentList.name || currentList.name.trim() === "") {
//       alert("List name cannot be empty.");
//       return;
//     }

//     //prevent duplicate names
//     const isDuplicate = lists.some((list, i) =>
//       i !== selectedIndex && list.name === currentList.name
//     );

//     if (isDuplicate) {
//       alert("You already have a list with that name.");
//       return;
//     }

//     const priorityMap = {
//       "1": "high",
//       "2": "medium",
//       "3": "low"
//     };

//     const payload = {
//       list_name: currentList.name,
//       category: "General",
//       user_id: parseInt(userId),
//       shared: false,
//       notification_radius: parseInt(currentList.reminders.radius),
//       notifications_per_day: parseInt(currentList.reminders.notificationsPerDay),
//       expiry_date: currentList.reminders.expiryDate || null,
//       items: currentList.items.map(item => ({
//         item_name: item.name,
//         quantity: parseInt(item.quantity),
//         priority: priorityMap[item.priority],
//         category: item.category || null
//       }))
//     };

//     try {
//       if (currentList.list_id) {
//         // Update the existing list
//         await axios.put(`http://localhost:8000/api/lists/${currentList.list_id}`, payload, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         console.log("List updated:", currentList.list_id);
//       } else {
//         // Create new list
//         const res = await axios.post("http://localhost:8000/api/lists", payload, {
//           headers: { Authorization: `Bearer ${token}` }
//         });
//         console.log("New list created:", res.data);

//         const updatedLists = [...lists];
//         updatedLists[selectedIndex].list_id = res.data.list_id;
//         setLists(updatedLists);

//       }

//       navigate('/dashboard');
//     } catch (err) {
//       console.error("Error saving or updating list:", err);
//       alert("Failed to save or update list.");
//     }
//   };


//   const [lists, setLists] = useState([]);

//   const [selectedIndex, setSelectedIndex] = useState(0);

//   // Handler for adding a new item
//   const handleAddItem = () => {
//     const updatedLists = [...lists];
//     updatedLists[selectedIndex].items.push({
//       ...newItem,
//       id: Date.now() // Add unique ID
//     });
//     setLists(updatedLists);
//     setNewItem({ category: "", name: "", quantity: "", priority: "low" });
//     setShowItemModal(false);
//   };

//   // Handler for removing an item
//   const handleRemoveItem = (itemId) => {
//     const updatedLists = [...lists];
//     updatedLists[selectedIndex].items = updatedLists[selectedIndex].items.filter(
//       item => item.id !== itemId
//     );
//     setLists(updatedLists);
//   };

//   // Handler for adding a new list
//   const handleAddList = () => {
//     const newList = {
//       name: `${t('ListPage.listName')} ${lists.length + 1}`,
//       items: [],
//       reminders: {
//         radius: "500",
//         notificationsPerDay: "1",
//         expiryDate: ""
//       },
//       isEditing: false
//     };
//     setLists([...lists, newList]);
//     setSelectedIndex(lists.length);
//   };


//   // Handler for selecting a list
//   const handleSelectList = (index) => {
//     setSelectedIndex(index);
//   };

//   // Handler for removing a list
//   const handleRemoveList = async (index) => {
//     const token = localStorage.getItem('jwtToken');
//     const listToDelete = lists[index];

//     if (!token || !listToDelete) return;

//     try {
//       const res = await axios.delete(`http://localhost:8000/api/lists/${listToDelete.list_id}`, {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       });

//       console.log("List deleted:", res.data);

//       const updatedLists = lists.filter((_, i) => i !== index);
//       setLists(updatedLists);

//       if (selectedIndex >= updatedLists.length) {
//         setSelectedIndex(0);
//       } else if (selectedIndex === index) {
//         setSelectedIndex(0);
//       } else if (selectedIndex > index) {
//         setSelectedIndex(selectedIndex - 1);
//       }

//     } catch (err) {
//       console.error("Error deleting list:", err);
//       alert("Failed to delete list.");
//     }
//   };


//   // Handler for editing list name
//   const toggleEdit = (index) => {
//     const updatedLists = lists.map((list, i) => ({
//       ...list,
//       isEditing: i === index
//     }));
//     setLists(updatedLists);
//   };

//   // Handler for saving edited list name
//   const saveEdit = async (index, newName) => {
//     const updatedLists = [...lists];
//     updatedLists[index].name = newName;
//     updatedLists[index].isEditing = false;
//     setLists(updatedLists);
  
//     const token = localStorage.getItem('jwtToken');
//     const listId = updatedLists[index].list_id;
  
//     if (listId) {
//       try {
//         const priorityMap = {
//           "1": "high",
//           "2": "medium",
//           "3": "low"
//         };
//         await axios.put(`http://localhost:8000/api/lists/${listId}`, {
//           list_name: newName,
//           category: "General",
//           user_id: localStorage.getItem("userId"), 
//           shared: false,
//           notification_radius: parseInt(updatedLists[index].reminders.radius),
//           notifications_per_day: parseInt(updatedLists[index].reminders.notificationsPerDay),
//           expiry_date: updatedLists[index].reminders.expiryDate || null,
//           items: updatedLists[index].items.map(item => ({
//             item_name: item.name,
//             quantity: parseInt(item.quantity),
//             priority: priorityMap[item.priority] || item.priority,
//             category: item.category || null
//           }))
//         }, {
//           headers: {
//             Authorization: `Bearer ${token}`
//           }
//         });
//       } catch (err) {
//         console.error("Failed to update list name:", err);
//         alert("Could not save name change.");
//       }
//     }
//   };
  

//   if (lists.length === 0 || !lists[selectedIndex]) {
//     return <div className="text-center mt-5">Loading your lists...</div>;
//   }

//   return (
//     <div className="container-fluid mt-4">
//       <div className="row">
//         {/* Left Column - Lists */}
//         <div className="col-md-3">
//           <div className="d-flex justify-content-between align-items-center mb-3">
//             <h5>{t('ListPage.title')}</h5>
//             <button
//               className="btn btn-sm btn-success"
//               onClick={handleAddList}
//             >
//               {t('ListPage.addList')}
//             </button>
//           </div>

//           <div className="list-group btn-success">
//             <div className="list-group btn-success">
//               {lists.map((list, index) => (
//                 <div
//                   key={index}
//                   className={`list-group-item list-group-item-action ${index === selectedIndex ? "bg-success text-white" : ""
//                     }`}
//                   onClick={() => handleSelectList(index)}
//                 >
//                   <div className="btn-success d-flex justify-content-between align-items-center">
//                     {list.isEditing ? (
//                       <input
//                         type="text"
//                         className="form-control form-control-sm"
//                         defaultValue={list.name}
//                         onBlur={(e) => saveEdit(index, e.target.value)}
//                         onClick={(e) => e.stopPropagation()}
//                         autoFocus
//                       />
//                     ) : (
//                       <span
//                         onDoubleClick={(e) => {
//                           e.stopPropagation();
//                           toggleEdit(index);
//                         }}
//                       >
//                         {list.name}
//                       </span>

//                     )}
//                     <button
//                       className="btn btn-sm btn-outline-danger"
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleRemoveList(index);
//                       }}
//                     >
//                       ×
//                     </button>
//                   </div>
//                 </div>
//               ))}
//             </div>

//           </div>
//         </div>

//         {/* Main Content Area */}
//         <div className="col-md-9">
//           <div className="card">
//             <div className="card-header d-flex justify-content-between align-items-center">
//               <h5 className="mb-0">{lists[selectedIndex].name}</h5>
//               <button
//                 className="btn btn-success"
//                 onClick={() => setShowItemModal(true)}
//               >
//                 {t('ListPage.addItem')}
//               </button>
//             </div>

//             <div className="card-body">
//               {lists[selectedIndex].items.length === 0 ? (
//                 <div className="text-center py-5">
//                   <i className="bi bi-cart-x fs-1 text-muted"></i>
//                   <h5 className="mt-3">{t('ListPage.itemHeader')}</h5>
//                   <p className="text-muted">{t('ListPage.itemDescription')}</p>
//                 </div>
//               ) : (
//                 <div className="table-responsive">
//                   <table className="table">
//                     <thead>
//                       <tr>
//                         <th>{t('ListPage.groceryMenuPriority')}</th>
//                         <th>{t('ListPage.groceryMenuCategory')}</th>
//                         <th>{t('ListPage.groceryMenuItem')}</th>
//                         <th>{t('ListPage.groceryMenuQuantity')}</th>
//                         <th>{t('ListPage.groceryMenuActions')}</th>
//                       </tr>
//                     </thead>
//                     <tbody>
//                       {lists[selectedIndex].items
//                         .sort((a, b) => a.priority - b.priority)
//                         .map((item) => (
//                           <tr key={item.id}>
//                             <td>
//                               <span className={`badge ${item.priority === "1" ? "bg-danger" :
//                                 item.priority === "2" ? "bg-warning" : "bg-info"
//                                 }`}>
//                                 {item.priority === "1" ? t('ListPage.groceryMenuPriorityHigh') :
//                                   item.priority === "2" ? t('ListPage.groceryMenuPriorityMedium') : t('ListPage.groceryMenuPriorityLow')}
//                               </span>
//                             </td>
//                             <td>{item.category || "-"}</td>
//                             <td>{item.name}</td>
//                             <td>{item.quantity || "-"}</td>
//                             <td>
//                               <button
//                                 className="btn btn-sm btn-outline-danger"
//                                 onClick={() => handleRemoveItem(item.id)}
//                               >
//                                 {t('ListPage.groceryMenuRemove')}
//                               </button>
//                             </td>
//                           </tr>
//                         ))}
//                     </tbody>
//                   </table>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Reminders Section */}
//           <div className="card mt-4">
//             <div className="card-header">
//               <h5 className="mb-0">{t('ListPage.reminderSettings')}</h5>
//             </div>
//             <div className="card-body">
//               <div className="mb-3">
//                 <label className="form-label">{t('ListPage.notificationRadius')}</label>
//                 <input
//                   type="range"
//                   className="form-range"
//                   min="100"
//                   max="5000"
//                   step="100"
//                   value={lists[selectedIndex].reminders.radius}
//                   onChange={(e) => {
//                     const updatedLists = [...lists];
//                     updatedLists[selectedIndex].reminders.radius = e.target.value;
//                     setLists(updatedLists);
//                   }}
//                 />
//                 <div className="text-center">
//                   {lists[selectedIndex].reminders.radius} {t('ListPage.notifRadiusUnit')}
//                 </div>
//               </div>

//               <div className="mb-3">
//                 <label className="form-label">{t('ListPage.notifPerDay')}</label>
//                 <input
//                   type="number"
//                   className="form-control"
//                   min="1"
//                   max="10"
//                   value={lists[selectedIndex].reminders.notificationsPerDay}
//                   onChange={(e) => {
//                     const value = parseInt(e.target.value, 10);
//                     const updatedLists = [...lists];
//                     if (!isNaN(value) && value >= 1) {
//                       updatedLists[selectedIndex].reminders.notificationsPerDay = value.toString();
//                       setLists(updatedLists);
//                     }
//                   }}
//                 />

//               </div>

//               <div className="mb-3">
//                 <label className="form-label">{t('ListPage.expireDate')}</label>
//                 <input
//                   type="date"
//                   className="form-control"
//                   value={lists[selectedIndex].reminders.expiryDate}
//                   onChange={(e) => {
//                     const updatedLists = [...lists];
//                     updatedLists[selectedIndex].reminders.expiryDate = e.target.value;
//                     setLists(updatedLists);
//                   }}
//                 />
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Add Item Modal */}
//       <Modal show={showItemModal} onHide={() => setShowItemModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>{t('ListPage.addMenuTitle')}</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-3">
//               <Form.Label>{t('ListPage.addMenuCategory')}</Form.Label>
//               <Form.Select
//                 value={newItem.category}
//                 onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
//               >
//                 <option value={t('ListPage.addMenuCategoryDairy')}>{t('ListPage.addMenuCategoryDairy')}</option>
//                 <option value={t('ListPage.addMenuCategoryFruits')}>{t('ListPage.addMenuCategoryFruits')}</option>
//                 <option value={t('ListPage.addMenuCategoryVegetables')}>{t('ListPage.addMenuCategoryVegetables')}</option>
//                 <option value={t('ListPage.addMenuCategoryBread')}>{t('ListPage.addMenuCategoryBread')}</option>
//                 <option value={t('ListPage.addMenuCategoryMeat')}>{t('ListPage.addMenuCategoryMeat')}</option>
//                 <option value={t('ListPage.addMenuCategoryFrozen')}>{t('ListPage.addMenuCategoryFrozen')}</option>
//                 <option value={t('ListPage.addMenuCategoryCanned')}>{t('ListPage.addMenuCategoryCanned')}</option>
//                 <option value={t('ListPage.addMenuCategoryDry')}>{t('ListPage.addMenuCategoryDry')}</option>
//                 <option value={t('ListPage.addMenuCategoryOther')}>{t('ListPage.addMenuCategoryOther')}</option>
//               </Form.Select>
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>{t('ListPage.addMenuItem')}</Form.Label>
//               <Form.Control
//                 type="text"
//                 placeholder={t('ListPage.addMenuItemDesc')}
//                 value={newItem.name}
//                 onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>{t('ListPage.addMenuQuantity')}</Form.Label>
//               <Form.Control
//                 type="number"
//                 min="1"
//                 max="100"
//                 placeholder={t('ListPage.addMenuQuantityDesc')}
//                 value={newItem.quantity}
//                 onChange={(e) => {
//                   let value = parseInt(e.target.value, 10);
//                   if (isNaN(value)) value = ''; // Allow empty input
//                   else if (value < 1) value = 1;
//                   else if (value > 100) value = 100;
//                   setNewItem({ ...newItem, quantity: value });
//                 }}
//               />
//             </Form.Group>


//             <Form.Group className="mb-3">
//               <Form.Label>{t('ListPage.addMenuPriority')}</Form.Label>
//               <p className="text-grey small opacity-70">{t('ListPage.addMenuPriorityDesc')}</p>
//               <Form.Select
//                 value={newItem.priority}
//                 onChange={(e) => setNewItem({ ...newItem, priority: e.target.value })}
//               >
//                 <option value="high">{t('ListPage.addMenuPriorityHigh')}</option>
//                 <option value="medium">{t('ListPage.addMenuPriorityMedium')}</option>
//                 <option value="low">{t('ListPage.addMenuPriorityLow')}</option>
//               </Form.Select>
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowItemModal(false)}>
//             {t('ListPage.addMenuCancel')}
//           </Button>
//           <Button variant="success" onClick={handleAddItem}>
//             {t('ListPage.addMenuAddButton')}
//           </Button>
//         </Modal.Footer>
//       </Modal>

//       {/* Save Button */}
//       <button
//         className="btn btn-success position-fixed bottom-0 end-0 m-3"
//         style={{ zIndex: 1000 }}
//         onClick={handleNextOrSave}
//       >
//         {buttonValue}
//       </button>
//     </div>
//   );
// }



import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Modal, Button, Form } from "react-bootstrap";
import axios from 'axios';

export default function ListPage() {
  const navigate = useNavigate(); 
  //const token = localStorage.getItem('jwtToken');
  const [buttonValue] = useState("Save & Next");
  const [showItemModal, setShowItemModal] = useState(false);
  const [newItem, setNewItem] = useState({
    category: "",
    name: "",
    quantity: "",
    priority: "3" // Default to low priority
  });
  
  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    const userId = localStorage.getItem('userId');
    
    if (!token || !userId) {
      console.log("No token or user ID, redirecting...");
      navigate("/list");
    }
  }, [navigate]);

  const handleNextOrSave = async () => {
    const token = localStorage.getItem('jwtToken');
    const userId = localStorage.getItem('userId');
  
    if (!token || !userId) {
      alert("User not logged in. Redirecting to address page...");
      return navigate('/address');
    }
  
    const currentList = lists[selectedIndex];

    const priorityMap = {
      "1": "low",
      "2": "medium",
      "3": "low" 
    };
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
      console.log("Payload being sent:", payload);
      const res = await axios.post("http://localhost:8000/api/lists", payload, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
  
      console.log("List saved:", res.data);
      navigate('/dashboard');
    } catch (err) {
      console.error("Error saving list:", err);
      alert("Failed to save list. Please try again or check backend.");
    }
  };  

  const [lists, setLists] = useState([
    {
      name: "Groceries",
      items: [],
      reminders: { 
        radius: "500", 
        notificationsPerDay: "1",
        expiryDate: "" 
      },
      isEditing: false,
    }
  ]);

  const [selectedIndex, setSelectedIndex] = useState(0);

  // Handler for adding a new item
  const handleAddItem = () => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items.push({
      ...newItem,
      id: Date.now() // Add unique ID
    });
    setLists(updatedLists);
    setNewItem({ category: "", name: "", quantity: "", priority: "3" });
    setShowItemModal(false);
  };

  // Handler for removing an item
  const handleRemoveItem = (itemId) => {
    const updatedLists = [...lists];
    updatedLists[selectedIndex].items = updatedLists[selectedIndex].items.filter(
      item => item.id !== itemId
    );
    setLists(updatedLists);
  };

  // Handler for adding a new list
  const handleAddList = () => {
    const newList = {
      name: `List ${lists.length + 1}`,
      items: [],
      reminders: { 
        radius: "500", 
        notificationsPerDay: "1",
        expiryDate: "" 
      },
      isEditing: false,
    };
    setLists([...lists, newList]);
    setSelectedIndex(lists.length); // Select the new list
  };

  // Handler for selecting a list
  const handleSelectList = (index) => {
    setSelectedIndex(index);
  };

  // Handler for removing a list
  const handleRemoveList = (index) => {
    if (lists.length > 1) {
      const updatedLists = lists.filter((_, i) => i !== index);
      setLists(updatedLists);
      
      // Adjust selected index if needed
      if (selectedIndex === index) {
        setSelectedIndex(0);
      } else if (selectedIndex > index) {
        setSelectedIndex(selectedIndex - 1);
      }
    }
  };

  // Handler for editing list name
  /*const toggleEdit = (index) => {
    const updatedLists = lists.map((list, i) => ({
      ...list,
      isEditing: i === index
    }));
    setLists(updatedLists);
  };*/

  // Handler for saving edited list name
  const saveEdit = (index, newName) => {
    const updatedLists = [...lists];
    updatedLists[index].name = newName;
    updatedLists[index].isEditing = false;
    setLists(updatedLists);
  };

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Left Column - Lists */}
        <div className="col-md-3">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5>Your Lists</h5>
            <button 
              className="btn btn-sm btn-success"
              onClick={handleAddList}
            >
              + New List
            </button>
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
                  {list.isEditing ? (
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      defaultValue={list.name}
                      onBlur={(e) => saveEdit(index, e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  ) : (
                    <span onClick={() => handleSelectList(index)}>
                      {list.name}
                    </span>
                  )}
                  <button 
                    className="btn btn-sm btn-outline-danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveList(index);
                    }}
                  >
                    ×
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="col-md-9">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">{lists[selectedIndex].name}</h5>
              <button 
                className="btn btn-success"
                onClick={() => setShowItemModal(true)}
              >
                + Add Item
              </button>
            </div>
            
            <div className="card-body">
              {lists[selectedIndex].items.length === 0 ? (
                <div className="text-center py-5">
                  <i className="bi bi-cart-x fs-1 text-muted"></i>
                  <h5 className="mt-3">No items in this list</h5>
                  <p className="text-muted">Click "Add Item" to get started</p>
                </div>
              ) : (
                <div className="table-responsive">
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
                            <td>
                              <span className={`badge ${
                                item.priority === "1" ? "bg-danger" :
                                item.priority === "2" ? "bg-warning" : "bg-info"
                              }`}>
                                {item.priority === "1" ? "High" :
                                 item.priority === "2" ? "Medium" : "Low"}
                              </span>
                            </td>
                            <td>{item.category || "-"}</td>
                            <td>{item.name}</td>
                            <td>{item.quantity || "-"}</td>
                            <td>
                              <button 
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => handleRemoveItem(item.id)}
                              >
                                Remove
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* Reminders Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h5 className="mb-0">Reminder Settings</h5>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Notification Radius (feet)</label>
                <input
                  type="range"
                  className="form-range"
                  min="100"
                  max="5000"
                  step="100"
                  value={lists[selectedIndex].reminders.radius}
                  onChange={(e) => {
                    const updatedLists = [...lists];
                    updatedLists[selectedIndex].reminders.radius = e.target.value;
                    setLists(updatedLists);
                  }}
                />
                <div className="text-center">
                  {lists[selectedIndex].reminders.radius} ft
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Notifications Per Day</label>
                <input
                  type="number"
                  className="form-control"
                  min="1"
                  max="10"
                  value={lists[selectedIndex].reminders.notificationsPerDay}
                  onChange={(e) => {
                    const value = parseInt(e.target.value, 10);
                    const updatedLists = [...lists];
                    if (!isNaN(value) && value >= 1) {
                      updatedLists[selectedIndex].reminders.notificationsPerDay = value.toString();
                      setLists(updatedLists);
                    }
                  }}
                />

              </div>

              <div className="mb-3">
                <label className="form-label">Expiry Date</label>
                <input
                  type="date"
                  className="form-control"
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
      </div>

      {/* Add Item Modal */}
      <Modal show={showItemModal} onHide={() => setShowItemModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add New Item</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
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
              <Form.Control
                type="text"
                placeholder="Enter item name (e.g. Milk)"
                value={newItem.name}
                onChange={(e) => setNewItem({...newItem, name: e.target.value})}
              />
            </Form.Group>

            <Form.Group className="mb-3">
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              min="1"
              max="100"
              placeholder="Enter quantity (e.g., 2 lbs, 1 dozen)"
              value={newItem.quantity}
              onChange={(e) => {
                let value = parseInt(e.target.value, 10);
                if (isNaN(value)) value = ''; // Allow empty input
                else if (value < 1) value = 1;
                else if (value > 100) value = 100;
                setNewItem({ ...newItem, quantity: value });
              }}
            />
          </Form.Group>


            <Form.Group className="mb-3">
              <Form.Label>Priority</Form.Label>
              <p className="text-grey small opacity-70">Used to determine notification urgency and frequency</p>
              <Form.Select 
                value={newItem.priority}
                onChange={(e) => setNewItem({...newItem, priority: e.target.value})}
              >
                <option value="1">High Priority</option>
                <option value="2">Medium Priority</option>
                <option value="3">Low Priority</option>
              </Form.Select>
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowItemModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleAddItem}>
            Add Item
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Save Button */}
      <button 
        className="btn btn-success position-fixed bottom-0 end-0 m-3"kj
        style={{ zIndex: 1000 }}
        onClick={handleNextOrSave}
      >
        {buttonValue}
      </button>
    </div>
  );
}