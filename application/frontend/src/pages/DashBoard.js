import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import jsPDF from 'jspdf';
import axios from 'axios';


import exportIcon from '../assets/export.png';
import editIcon from '../assets/edit.png';
import userIcon from '../assets/user.png';
import shareIcon from '../assets/share.png';

export default function DashboardPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);
  const {t} = useTranslation();

  const [lists, setLists] = useState([]);
  const [selected, setSelected] = useState({});
  const [activityLog, setActivityLog] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [shareTarget, setShareTarget] = useState('');
  const [selectedListName, setSelectedListName] = useState('');
  const [selectedListId, setSelectedListId] = useState(null);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showPhotoModal, setShowPhotoModal] = useState(false);
  const [sharedCount, setSharedCount] = useState(0);
  const [editingListId, setEditingListId] = useState(null);
  const [newListName, setNewListName] = useState('');
  const [showAIModal, setShowAIModal] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [savedAddress, setSavedAddress] = useState(null);
  const [aiResponse, setAiResponse] = useState('');
  const [savedLists, setSavedLists] = useState([]);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);

  // Helper function to show a notification
  const token = localStorage.getItem("jwtToken")
  const fetchedStoresRef = useRef(false);
  function showNotification(title, message) {
    console.log("This is first step");
    if (Notification.permission === "granted") {
      //console.log("Ok it comes here!");
      console.log("Sending notification:", title, message);
      alert(`${title}, ${message}`);
      new Notification(title, { body: message });
    }
  }
  
  // Function to fetch nearby stores
  async function fetchNearbyStores(userId, addressId) {
    let storeNames = [];
    axios.get(`https://grocgenie.duckdns.org/user_stores?user_id=${userId}&address_id=${addressId}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then (res => {
      //console.log(res.data);
      for(let i = 0; i < res.data.length; i++)
      {
        storeNames.push(res.data[i].store_name);
      }
      console.log(storeNames);

      if (storeNames && storeNames.length > 0) {
        for(let i = 0; i < 2; i++)
        {
          //console.log("It comes here so that's good");
          showNotification("GROCERY REMINDER", `${[storeNames[i]]} is nearby`);
        }
      }

    }).catch(err => {
      console.log("Failed to get stores", err);
    })
  }

  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const userId = localStorage.getItem("userId");

    if (!token || !userId) {
      navigate("/login");
      return;
    }

    // fetch all user lists
    axios.get(`https://grocgenie.duckdns.org/api/lists/user/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        const allLists = res.data;
        const incomplete = res.data.filter(list => list.completed === false);
        const completed = allLists.filter(list => list.completed === true);

        setLists(incomplete); 
        setCompletedCount(completed.length); 
      })
      .catch(err => {
        console.error("List fetch failed:", err);
        navigate("/login");
      });

    // fetch activity logs
    axios.get(`https://grocgenie.duckdns.org/api/activity_log/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setActivityLog(res.data))
      .catch(err => console.error("Log fetch failed:", err));

    // fetch count of shared lists
    axios.get(`https://grocgenie.duckdns.org/api/lists/shared/count/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setSharedCount(res.data))
      .catch(err => console.error("Shared list count fetch failed:", err));

    // fetch user's saved addresses
    axios.get(`https://grocgenie.duckdns.org/api/address/${userId}`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        if (res.data.length > 0) {
          setSavedAddress(res.data[res.data.length - 1]); // get most recent
        }
      })
      .catch(err => console.error("Address fetch failed:", err));

  }, [navigate]);



  useEffect(() => {
    // Ask for notification permission
    Notification.requestPermission().then((permission) => {
      if (permission !== "granted") {
        alert("Please enable browser notifications to receive reminders.");
      }
    });
  
    // Ask for location permission by calling geolocation once
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          console.log("Location access granted.");
        },
        (error) => {
          alert("Please allow location access to receive location-based reminders.");
          console.error("Geolocation error:", error);
        }
      );
    } else {
      alert("Geolocation is not supported by your browser.");
    }
    const userId = localStorage.getItem("userId");

    if (savedAddress && userId && !fetchedStoresRef.current) {
      const hasShown = sessionStorage.getItem("notifiedOnce");
      if (!hasShown) {
        fetchedStoresRef.current = true;
        sessionStorage.setItem("notifiedOnce", "true");
        fetchNearbyStores(userId, savedAddress.address_id);
      }
    }
  }, [savedAddress]);
  
    //const userId = localStorage.getItem("userId");
    //if (!userId || !("geolocation" in navigator)) return;
  
    // Poll location every 60 seconds
    /*const interval = setInterval(() => {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const res = await fetch("https://grocgenie.duckdns.org/location-check/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              user_id: parseInt(userId),
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            }),
          });
          const data = await res.json();
          data.triggered_reminders.forEach((reminder) => {
            showNotification("📍 Grocery Reminder", reminder.message || "You have a nearby task!");
          });
        } catch (err) {
          console.error("Location check failed", err);
        }
      });
    }, 60000); // every 60 seconds  */
  
 //   return () => clearInterval(interval);
  
  



  const handleSignOut = () => {
    localStorage.removeItem('jwtToken');
    navigate('/login');
  };

  const handleSave = async () => {
    const token = localStorage.getItem("jwtToken");
    const userId = localStorage.getItem("userId");

    const selectedIds = Object.keys(selected).filter(id => selected[id]);
    const updatedLists = lists.map(list =>
      selected[list.list_id] ? { ...list, completed: true } : list
    );
    setLists(updatedLists);

    const newActivities = [];

    for (let id of selectedIds) {
      try {
        // Mark as completed in DB
        await axios.patch(`https://grocgenie.duckdns.org/api/lists/${id}/complete`, null, {
          headers: { Authorization: `Bearer ${token}` }
        });
        window.location.reload();
        // Log to activity table
        await axios.post(`https://grocgenie.duckdns.org/activity_log/${userId}`, {
          action: "Completed List",
          details: `"${lists.find(l => l.list_id === parseInt(id))?.list_name}" marked complete`,
          date: new Date().toISOString().slice(0, 10)
        });

        // Push to frontend activityLog
        newActivities.push({
          date: new Date().toISOString().slice(0, 10),
          action: "Completed List",
          details: `"${lists.find(l => l.list_id === parseInt(id))?.list_name}"`
        });

      } catch (err) {
        console.error(`Failed to complete list ${id}:`, err);
      }
    }

    setActivityLog([...activityLog, ...newActivities]);
    setSelected({});
  };


  const confirmShare = async () => {
    if (!shareTarget.trim()) return;

    try {
      await axios.post("https://grocgenie.duckdns.org/api/share", {
        list_id: selectedListId,
        recipient_email: shareTarget
      });

      setActivityLog([
        ...activityLog,
        {
          date: new Date().toISOString().slice(0, 10),
          action: 'Shared',
          details: `"${selectedListName}" with ${shareTarget}`
        }
      ]);

      alert(`Shared "${selectedListName}" with ${shareTarget}`);
      setShowModal(false);
      setShareTarget('');
    } catch (err) {
      alert(JSON.stringify(err.response?.data || { error: "Failed to share" }));
    }
  };

  const handleExport = (type) => {
    const selectedIds = Object.keys(selected).filter(id => selected[id]);
    const selectedLists = selectedIds
      .map(id => lists.find(l => l.list_id === parseInt(id)))
      .filter(Boolean);

    if (selectedLists.length === 0) {
      alert("Please select at least one list to export.");
      return;
    }

    if (type === 'CSV') {
      const csv = selectedLists.map(list => `${list.list_name}`).join("\n");
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "lists.csv";
      link.click();
      URL.revokeObjectURL(url);
    }

    if (type === 'PDF') {
      const doc = new jsPDF();
      doc.text("Exported Lists", 10, 10);
      let y = 20;
      selectedLists.forEach((list, i) => {
        doc.text(`${i + 1}. ${list.list_name}`, 10, y);
        y += 10;
        if (list.items) {
          list.items.forEach(item => {
            doc.text(`- ${item.item_name} (${item.quantity})`, 15, y);
            y += 10;
          });
        }
        y += 5;
      });
      doc.save("lists.pdf");
    }

    if (type === 'Print') {
      const printWindow = window.open('', '', 'height=400,width=600');
      printWindow.document.write('<html><head><title>Print List</title></head><body>');
      printWindow.document.write('<h3>Selected Lists</h3><ul>');

      selectedLists.forEach(list => {
        printWindow.document.write(`<li><strong>${list.list_name}</strong><ul>`);
        if (list.items) {
          list.items.forEach(item => {
            printWindow.document.write(`<li>${item.item_name} - ${item.quantity}</li>`);
          });
        }
        printWindow.document.write('</ul></li>');
      });

      printWindow.document.write('</ul></body></html>');
      printWindow.document.close();
      printWindow.print();
    }

    setShowExportModal(false);
  };

  const promptBackendHandle = async () => {
    try {
      const res = await fetch("https://grocgenie.duckdns.org/api/generate-ai-list", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ prompt })
      });

      const data = await res.json();
      setAiResponse(data);
      setShowResponseModal(true);
      setShowAIModal(false);
    } catch (err) {
      console.error("Failed to generate AI suggestions:", err);
    }
  };

  const handleSaveList = () => {
    if (!aiResponse) return;
    
    const newList = {
      list_id: Date.now(), // Temporary ID
      list_name: `AI Generated - ${new Date().toLocaleString()}`,
      items: aiResponse.split('\n').filter(line => line.trim()).map(line => ({
        item_name: line.replace(/^- /, '').trim(),
        quantity: 1,
        priority: 'medium',
        category: 'other'
      })),
      completed: false
    };
    
    setLists([...lists, newList]);
    setShowResponseModal(false);
    setAiResponse('');
  };

  const handleDeleteResponse = () => {
    setAiResponse('');
    setShowResponseModal(false);
  };

  const updateListName = async (listId) => {
    const token = localStorage.getItem("jwtToken");
    try {
      await axios.put(`https://grocgenie.duckdns.orgapi/lists/${listId}/rename`, {
        new_name: newListName
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setLists(lists.map(l =>
        l.list_id === listId ? { ...l, list_name: newListName } : l
      ));
    } catch (err) {
      alert("Failed to rename list.");
      console.error(err);
    } finally {
      setEditingListId(null);
      setNewListName('');
    }
  };

  const openFileLibrary = () => fileInputRef.current.click();
  const openCamera = () => cameraInputRef.current.click();

  const totalSpending = (completedCount * 66.39).toFixed(2);

  const handleDelete = async () => {
    const token = localStorage.getItem("jwtToken");
    const selectedIds = Object.keys(selected).filter(id => selected[id]);

    if (selectedIds.length === 0) return;

    try {
      await Promise.all(selectedIds.map(id =>
        axios.delete(`https://grocgenie.duckdns.org/api/lists/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ))

      const updatedLists = lists.filter(list => !selectedIds.includes(list.list_id.toString()));
      setLists(updatedLists);

      const newActivities = selectedIds.map(id => ({
        date: new Date().toISOString().slice(0, 10),
        action: 'Deleted List',
        details: `"${lists.find(l => l.list_id.toString() === id)?.list_name}"`
      }));
      setActivityLog([...activityLog, ...newActivities]);
      setSelected({});
      window.location.reload();
    } catch (err) {
      alert("Failed to delete selected list(s).");
      console.error(err);
    }
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">{t('DashboardPage.title')}</h1>
        <div className="d-flex flex-column align-items-center me-3">
          <img src={userIcon} alt="Profile" className="rounded-circle mb-1" style={{ width: '40px', height: '40px' }} />
          <span className="fw-semibold">{t('DashboardPage.user')}</span>
        </div>
        {/* <button className="btn btn-success" onClick={handleSignOut}>Sign Out</button> */}
      </div>

      {/* Top Stats */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center border-success shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">{t('DashboardPage.completedLists')}</h6>
              <h3 className="text-success">{completedCount}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center border-success shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">{t('DashboardPage.notifPerDay')}</h6>
              <h3 className="text-success">{lists.reduce((sum, list) => sum + (list.notifications_per_day || 0), 0)}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center border-success shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">{t('DashboardPage.sharedLists')}</h6>
              <h3 className="text-success">{sharedCount}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center border-success shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">{t('DashboardPage.totalLists')}</h6>
              <h3 className="text-success">{lists.length + savedLists.length}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Content Cards */}
      <div className="row g-4">
        {/* My Lists */}
        <div className="col-md-6">
          <div className="card border-success h-100">
            <div className="card-body d-flex flex-column">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h4>{t('DashboardPage.myLists')}</h4>
                <img
                  src={exportIcon}
                  alt="Export"
                  style={{ width: '35px', height: '35px', cursor: 'pointer' }}
                  onClick={() => setShowExportModal(true)}
                />
              </div>
              <p>{t('DashboardPage.myListsDesc')}</p>

              <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {lists.filter(list => !list.completed).map(list => (
                  <div key={list.list_id} className="d-flex justify-content-between align-items-center border rounded p-2 mb-2">
                    <div className="d-flex align-items-center">
                      <input
                        type="checkbox"
                        className="form-check-input me-2"
                        checked={selected[list.list_id] || false}
                        onChange={(e) => {
                          setSelected({ ...selected, [list.list_id]: e.target.checked });
                        }}
                      />
                      {editingListId === list.list_id ? (
                        <input
                          type="text"
                          className="form-control form-control-sm"
                          value={newListName}
                          onChange={(e) => setNewListName(e.target.value)}
                          onBlur={() => updateListName(list.list_id)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") updateListName(list.list_id);
                          }}
                          autoFocus
                        />
                      ) : (
                        <span onClick={() => {
                          setEditingListId(list.list_id);
                          setNewListName(list.list_name);
                        }} style={{ cursor: 'pointer' }}>
                          {list.list_name}
                        </span>
                      )}
                    </div>
                    <img
                      src={shareIcon}
                      alt="Share"
                      style={{ width: '25px', height: '25px', cursor: 'pointer' }}
                      onClick={() => {
                        setSelectedListId(list.list_id);
                        setSelectedListName(list.list_name);
                        setShowModal(true);
                      }}
                    />
                  </div>
                ))}
              </div>

              <div className="d-flex justify-content-between align-items-center mt-3">
                {Object.values(selected).some(val => val) && (
                  <button className="btn btn-danger" onClick={handleDelete}>{t('DashboardPage.deleteButton')}</button>
                )}
                <div className="d-flex align-items-center gap-2">
                  <img
                    src={editIcon}
                    alt="Edit"
                    style={{ width: '35px', height: '35px', cursor: 'pointer' }}
                    onClick={() => navigate('/list')}
                  />
                  <button className="btn btn-success" onClick={handleSave}>{t('DashboardPage.saveButton')}</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics */}
        <div className="col-md-6">
          <div className="card border-success h-100">
            <div className="card-body d-flex flex-column">
              <h4>{t('DashboardPage.listAnalytics')}</h4>
              <p>{t('DashboardPage.listAnalyticsDesc')}</p>
              <div style={{ overflowY: 'auto', maxHeight: '250px' }}>
                <table className="table mb-0">
                  <thead>
                    <tr><th>{t('DashboardPage.analyticsDate')}</th><th>{t('DashboardPage.analyticsAction')}</th><th>{t('DashboardPage.analyticsDetails')}</th></tr>
                  </thead>
                  <tbody>
                    {activityLog.map((log, i) => (
                      <tr key={i}>
                        <td>{log.date}</td>
                        <td>{log.action}</td>
                        <td>{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Smart List Assistant */}
        <div className="col-md-8">
          <div className="card border-success h-100">
            <div className="card-body">
              <h4>{t('DashboardPage.smartListAssistant')}</h4>
              <p>{t('DashboardPage.smartListAssistantDesc')}</p>
              {/* <div className="mb-2">
                <button className="btn btn-outline-success btn-sm w-100" onClick={() => setShowPhotoModal(true)}>{t('DashboardPage.genFromPhoto')}</button>
                <p className="text-muted small">{t('DashboardPage.genFromPhotoDesc')}</p>
              </div> */}
              <div>
                <button className="btn btn-outline-success btn-md w-100" onClick={() => setShowAIModal(true)}>{t('DashboardPage.getSmartSuggestions')}</button>
                <p className="text-muted small">{t('DashboardPage.getSmartSuggestionsDesc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Address Card */}
        <div className="col-md-4">
          <div className="card border-success h-100">
            <div className="card-body text-center">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="card-title mb-0">{t('DashboardPage.savedAddress')}</h5>
                <img
                  src={editIcon}
                  alt="Edit Address"
                  style={{ width: '35px', height: '35px', cursor: 'pointer' }}
                  onClick={() => navigate('/address')}
                />
              </div>
              {savedAddress ? (
                <>
                  <p className="text-muted mb-0">{savedAddress.street}</p>
                  <p className="text-muted mb-0">
                    {savedAddress.city}, {savedAddress.state} {savedAddress.zip_code}
                  </p>
                </>
              ) : (
                <p className="text-muted">No address saved yet.</p>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Saved AI Lists Section */}
      {savedLists.length > 0 && (
        <div className="row mt-4">
          <div className="col-12">
            <div className="card border-success">
              <div className="card-body">
                <h4>AI Generated Lists</h4>
                <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                  {savedLists.map((list, index) => (
                    <div key={index} className="border rounded p-2 mb-2">
                      <div className="d-flex justify-content-between align-items-center">
                        <h5>{list.list_name}</h5>
                        <div>
                          <button 
                            className="btn btn-sm btn-outline-danger me-2"
                            onClick={() => {
                              setSavedLists(savedLists.filter((_, i) => i !== index));
                            }}
                          >
                            Delete
                          </button>
                          <button 
                            className="btn btn-sm btn-outline-success"
                            onClick={() => {
                              // Implement functionality to use this list
                              alert(`Using list: ${list.list_name}`);
                            }}
                          >
                            Use List
                          </button>
                        </div>
                      </div>
                      <ul>
                        {list.items.map((item, i) => (
                          <li key={i}>{item.item_name}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>{t('DashboardPage.share')} "{selectedListName}"</Modal.Title></Modal.Header>
        <Modal.Body>
          <input className="form-control" placeholder={t('DashboardPage.shareDetails')} value={shareTarget} onChange={(e) => setShareTarget(e.target.value)} />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>{t('DashboardPage.cancelButton')}</Button>
          <Button variant="success" onClick={confirmShare}>{t('DashboardPage.shareButton')}</Button>
        </Modal.Footer>
      </Modal>

      {/* Export Modal */}
      <Modal show={showExportModal} onHide={() => setShowExportModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>{t('DashboardPage.exportList')}</Modal.Title></Modal.Header>
        <Modal.Body>
          <div className="d-grid gap-2">
            <Button variant="outline-success" onClick={() => handleExport("Print")}>{t('DashboardPage.printButton')}</Button>
            <Button variant="outline-success" onClick={() => handleExport("PDF")}>{t('DashboardPage.exportAsPDFButton')}</Button>
            <Button variant="outline-success" onClick={() => handleExport("CSV")}>{t('DashboardPage.exportAsCSVButton')}</Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* Photo Modal */}
      <Modal show={showPhotoModal} onHide={() => setShowPhotoModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>{t('DashboardPage.selectPhotoSource')}</Modal.Title></Modal.Header>
        <Modal.Body>
          <input type="file" accept="image/*" capture="environment" style={{ display: 'none' }} ref={cameraInputRef} onChange={() => alert("Camera file selected")} />
          <input type="file" accept="image/*" style={{ display: 'none' }} ref={fileInputRef} onChange={() => alert("Library file selected")} />
          <div className="d-grid gap-2 mt-2">
            <Button variant="outline-success" onClick={openCamera}>{t('DashboardPage.useCameraButton')}</Button>
            <Button variant="outline-success" onClick={openFileLibrary}>{t('DashboardPage.chooseFromLibraryButton')}</Button>
            <Button variant="outline-secondary" onClick={() => setShowPhotoModal(false)}>{t('DashboardPage.cancelButton')}</Button>
          </div>
        </Modal.Body>
      </Modal>

      {/* AI Prompt Modal */}
      <Modal show={showAIModal} onHide={() => setShowAIModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Smart Suggestions</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Generate a list by entering a prompt below:</p>
          <Form.Group>
            <Form.Control
              type="text"
              placeholder="Enter a prompt..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="form-control"
            />
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAIModal(false)}>
            Close
          </Button>
          <Button variant="success" onClick={promptBackendHandle}>
            Generate Suggestions
          </Button>
        </Modal.Footer>
      </Modal>

      {/* AI Response Modal */}
      <Modal show={showResponseModal} onHide={() => setShowResponseModal(false)} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>AI Generated List</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ whiteSpace: 'pre-line', minHeight: '200px' }}>
          {aiResponse}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="danger" onClick={handleDeleteResponse}>
            Delete
          </Button>
          <Button variant="success" onClick={handleSaveList}>
            Save to Dashboard
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}