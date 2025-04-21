import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';

import exportIcon from '../assets/export.png';
import editIcon from '../assets/edit.png';
import userIcon from '../assets/user.png';

export default function DashboardPage() {
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem('jwtToken');
    navigate('/login');
  }

  useEffect(() => {
    const token = localStorage.getItem('jwtToken');
    if (!token) {
      navigate('/');
    }
  }, [navigate]);

  const [lists, setLists] = useState([
    { id: 1, name: "List 1", completed: false },
    { id: 2, name: "List 2", completed: false },
  ]);
  const [selected, setSelected] = useState({});
  const [activityLog, setActivityLog] = useState([
    { date: '2025-04-17', action: 'Created List', details: '"List 1"' }
  ]);
  const [showModal, setShowModal] = useState(false);
  const [shareTarget, setShareTarget] = useState('');
  const [selectedListName, setSelectedListName] = useState('');
  const [showExportModal, setShowExportModal] = useState(false);

  const handleSave = () => {
    const updatedLists = lists.map(list =>
      selected[list.id] ? { ...list, completed: true } : list
    );
    setLists(updatedLists);

    const newActivities = Object.keys(selected)
      .filter(id => selected[id])
      .map(id => ({
        date: new Date().toISOString().slice(0, 10),
        action: 'Completed List',
        details: `"${lists.find(l => l.id === parseInt(id))?.name}"`
      }));
    setActivityLog([...activityLog, ...newActivities]);
    setSelected({});
  };

  const handleShareClick = (listName) => {
    setSelectedListName(listName);
    setShowModal(true);
  };

  const confirmShare = () => {
    if (!shareTarget.trim()) return;
    setActivityLog([
      ...activityLog,
      {
        date: new Date().toISOString().slice(0, 10),
        action: 'Shared',
        details: `"${selectedListName}" with ${shareTarget}`
      }
    ]);
    alert(`Shared "${selectedListName}" with ${shareTarget}`);
    setShareTarget('');
    setShowModal(false);
  };

  const completedCount = lists.filter(l => l.completed).length;
  const totalSpending = (completedCount * 66.39).toFixed(2);

  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold">Dashboard</h1>
        <div className="d-flex align-items-center">
          <span className="fw-semibold me-2">GroceryGenieUser</span>
          <img src={userIcon} alt="Profile" className="rounded-circle" style={{ width: '40px', height: '40px' }} />
        </div>
        <button className='btn btn-success'onClick={handleSignOut}>
          Sign Out
        </button>
      </div>

      {/* Stats */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card text-center border-primary shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Completed Lists</h6>
              <h3 className="text-primary">{completedCount}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card text-center border-success shadow-sm">
            <div className="card-body">
              <h6 className="text-muted">Total Spending</h6>
              <h3 className="text-success">${totalSpending}</h3>
            </div>
          </div>
        </div>
      </div>

      {/* Content Cards */}
      <div className="row g-4">
        {/* My Lists */}
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h4>My Lists</h4>
                <img
                  src={exportIcon}
                  alt="Export"
                  style={{ width: '25px', height: '25px', cursor: 'pointer' }}
                  onClick={() => setShowExportModal(true)}
                />
              </div>
              <p>View and manage your saved lists.</p>
              {lists.filter(l => !l.completed).map(list => (
                <div key={list.id} className="d-flex justify-content-between align-items-center border rounded p-2 mb-2">
                  <div className="d-flex align-items-center">
                    <input
                      type="checkbox"
                      className="form-check-input me-2"
                      checked={selected[list.id] || false}
                      onChange={(e) => setSelected({ ...selected, [list.id]: e.target.checked })}
                    />
                    {list.name}
                  </div>
                  <button className="btn btn-outline-secondary btn-sm" onClick={() => handleShareClick(list.name)}>Share</button>
                </div>
              ))}
              <div className="text-end mt-3 d-flex justify-content-end align-items-center gap-2">
                <img
                  src={editIcon}
                  alt="Edit"
                  style={{ width: '35px', height: '35px', cursor: 'pointer' }}
                  onClick={() => navigate('/list')}
                />
                <button className="btn btn-success" onClick={handleSave}>Save</button>
              </div>
            </div>
          </div>
        </div>

        {/* List Analytics */}
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-body">
              <h4>List Analytics</h4>
              <p>Track your list completions and activity history below.</p>
              <table className="table">
                <thead>
                  <tr><th>Date</th><th>Action</th><th>Details</th></tr>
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

        {/* Smart List Assistant */}
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-body">
              <h4 className="card-title">Smart List Assistant</h4>
              <p>Use AI to generate your list quickly.</p>
              <div className="mb-2">
                <button className="btn btn-outline-success btn-sm w-100">Generate from Photo</button>
                <p className="text-muted small">Use a photo of your fridge or receipt to generate a list.</p>
              </div>
              <div>
                <button className="btn btn-outline-success btn-sm w-100">Get Smart Suggestions</button>
                <p className="text-muted small">AI-suggested items based on your usage, habits, and location.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Address Card */}
        <div className="col-md-6">
          <div className="card h-100">
            <div className="card-body text-center">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <h5 className="card-title mb-0">Saved Address</h5>
                <img
                  src={editIcon}
                  alt="Edit Address"
                  style={{ width: '35px', height: '35px', cursor: 'pointer' }}
                  onClick={() => navigate('/address')}
                />
              </div>
              <p className="text-muted mb-0">123 Main St</p>
              <p className="text-muted mb-0">San Francisco, CA 94105</p>
            </div>
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>Share "{selectedListName}"</Modal.Title></Modal.Header>
        <Modal.Body>
          <input
            className="form-control"
            placeholder="Enter email or phone number"
            value={shareTarget}
            onChange={(e) => setShareTarget(e.target.value)}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="success" onClick={confirmShare}>Share</Button>
        </Modal.Footer>
      </Modal>

      {/* Export Modal */}
      <Modal show={showExportModal} onHide={() => setShowExportModal(false)} centered>
        <Modal.Header closeButton><Modal.Title>Export List</Modal.Title></Modal.Header>
        <Modal.Body>
          <div className="d-grid gap-2">
            <Button variant="outline-success" onClick={() => alert("Print selected")}>Print</Button>
            <Button variant="outline-success" onClick={() => alert("PDF export")}>Export as PDF</Button>
            <Button variant="outline-success" onClick={() => alert("CSV export")}>Export as CSV</Button>
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
}
