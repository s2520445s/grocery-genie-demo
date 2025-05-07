// GeofencingTest.js
// A test component to verify the geofencing functionality with mock data
import React, { useState, useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Mock store data for testing
const MOCK_STORES = [
  {
    store_id: 1,
    store_name: "Whole Foods Market",
    address: "399 4th St, San Francisco, CA 94107",
    latitude: 37.7822,
    longitude: -122.3995
  },
  {
    store_id: 2,
    store_name: "Trader Joe's",
    address: "555 9th St, San Francisco, CA 94103",
    latitude: 37.7713,
    longitude: -122.4088
  },
  {
    store_id: 3,
    store_name: "Safeway",
    address: "298 King St, San Francisco, CA 94107",
    latitude: 37.7765,
    longitude: -122.3943
  },
  {
    store_id: 4,
    store_name: "Target",
    address: "789 Mission St, San Francisco, CA 94103",
    latitude: 37.7841,
    longitude: -122.4052
  },
  {
    store_id: 5,
    store_name: "Costco Wholesale",
    address: "450 10th St, San Francisco, CA 94103",
    latitude: 37.7714,
    longitude: -122.4106
  },
  {
    store_id: 6,
    store_name: "Gus's Community Market",
    address: "1101 4th St, San Francisco, CA 94158",
    latitude: 37.7753,
    longitude: -122.3908
  }
];

const GeofencingTest = () => {
  const [latitude, setLatitude] = useState(37.7749);
  const [longitude, setLongitude] = useState(-122.4194);
  const [radius, setRadius] = useState(1); // Smaller radius for mock data
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const radiusCircle = useRef(null);
  const markers = useRef([]);

  // Calculate distance between two points using Haversine formula
  const haversine = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Test the geofencing with mock data
  const testGeofencing = () => {
    setLoading(true);
    setError(null);
    
    try {
      // Filter stores within radius using Haversine formula
      const storesInRadius = MOCK_STORES.map(store => {
        const distance = haversine(latitude, longitude, store.latitude, store.longitude);
        return { ...store, distance_km: distance };
      }).filter(store => store.distance_km <= radius)
        .sort((a, b) => a.distance_km - b.distance_km);
      
      setStores(storesInRadius);
      
      // Update map visualization
      updateMapVisualization();
    } catch (err) {
      console.error('Error in geofencing calculation:', err);
      setError(err.message || 'Failed to calculate stores in radius');
    } finally {
      setLoading(false);
    }
  };
  
  // Update the map visualization with circles and markers
  const updateMapVisualization = () => {
    if (!mapInstance.current) return;
    
    // Clear previous markers
    markers.current.forEach(marker => marker.remove());
    markers.current = [];
    
    // Clear previous circle
    if (radiusCircle.current) {
      radiusCircle.current.remove();
    }
    
    // Add new circle
    radiusCircle.current = L.circle([latitude, longitude], {
      color: 'blue',
      fillColor: '#30f',
      fillOpacity: 0.2,
      radius: radius * 1000 // Convert km to meters
    }).addTo(mapInstance.current);
    
    // Add markers for filtered stores
    stores.forEach(store => {
      const marker = L.marker([store.latitude, store.longitude])
        .addTo(mapInstance.current)
        .bindPopup(`<b>${store.store_name}</b><br>${store.address}<br>Distance: ${store.distance_km.toFixed(2)} km`);
      markers.current.push(marker);
    });
    
    // Fit bounds to include all stores and the radius
    if (stores.length > 0) {
      const bounds = L.latLngBounds([
        [latitude, longitude],
        ...stores.map(store => [store.latitude, store.longitude])
      ]);
      mapInstance.current.fitBounds(bounds.pad(0.1));
    } else {
      mapInstance.current.setView([latitude, longitude], 13);
    }
  };

  // Initialize map when component mounts
  useEffect(() => {
    if (mapRef.current && !mapInstance.current) {
      // Initialize map
      mapInstance.current = L.map(mapRef.current).setView([latitude, longitude], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; OpenStreetMap contributors'
      }).addTo(mapInstance.current);
      
      // Add markers for all mock stores
      MOCK_STORES.forEach(store => {
        const marker = L.marker([store.latitude, store.longitude])
          .addTo(mapInstance.current)
          .bindPopup(`<b>${store.store_name}</b><br>${store.address}`);
        markers.current.push(marker);
      });
    }
    
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);
  
  // Run initial geofencing test when map is ready
  useEffect(() => {
    if (mapInstance.current) {
      testGeofencing();
    }
  }, [mapInstance.current]);

  return (
    <div className="container mt-4">
      <h2>Geofencing Test</h2>
      <div className="row mb-3">
        <div className="col-md-4">
          <div className="form-group">
            <label htmlFor="latitude">Latitude</label>
            <input
              type="number"
              step="0.0001"
              className="form-control"
              id="latitude"
              value={latitude}
              onChange={(e) => setLatitude(parseFloat(e.target.value))}
            />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label htmlFor="longitude">Longitude</label>
            <input
              type="number"
              step="0.0001"
              className="form-control"
              id="longitude"
              value={longitude}
              onChange={(e) => setLongitude(parseFloat(e.target.value))}
            />
          </div>
        </div>
        <div className="col-md-4">
          <div className="form-group">
            <label htmlFor="radius">Radius (km)</label>
            <input
              type="number"
              step="0.1"
              className="form-control"
              id="radius"
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
            />
          </div>
        </div>
      </div>
      
      <div className="row mb-3">
        <div className="col-12">
          <button 
            className="btn btn-success" 
            onClick={testGeofencing}
            disabled={loading}
          >
            {loading ? 'Loading...' : 'Test Geofencing'}
          </button>
          <p className="text-muted mt-2">Using mock data for demonstration</p>
        </div>
      </div>
      
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}
      
      <div className="row mb-3">
        <div className="col-12">
          <div style={{ width: '100%', height: '400px', borderRadius: '12px', margin: 'auto' }} ref={mapRef} id="geofencing-map"></div>
        </div>
      </div>
      
      <div className="row">
        <div className="col-12">
          <h3>Results ({stores.length} stores found)</h3>
          <div className="list-group">
            {stores.map((store) => (
              <div key={store.store_id} className="list-group-item">
                <h5>{store.store_name}</h5>
                <p className="mb-1">{store.address}</p>
                <small>Distance: {store.distance_km.toFixed(2)} km</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeofencingTest;
