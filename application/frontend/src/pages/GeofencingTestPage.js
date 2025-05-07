// GeofencingTestPage.js
import React from 'react';
import GeofencingTest from '../components/GeofencingTest';

const GeofencingTestPage = () => {
  return (
    <div className="container py-4">
      <h1 className="mb-4">GroceryGenie Geofencing Test</h1>
      <p className="lead mb-4">
        This page allows you to test the geofencing functionality by specifying a location and radius to find nearby grocery stores.
      </p>
      <GeofencingTest />
    </div>
  );
};

export default GeofencingTestPage;
