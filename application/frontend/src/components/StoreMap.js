import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import PropTypes from 'prop-types';

const StoreMap = ({ onMapReady }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
//MAZEN MOMENT
  useEffect(() => {
    if (!mapRef.current) return;
    if (mapInstance.current) return; 

    // Initialize map
    mapInstance.current = L.map(mapRef.current).setView([37.7749, -122.4194], 12); // Default: SF
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(mapInstance.current);
    
    // Expose map instance to parent component if callback provided
    if (onMapReady && typeof onMapReady === 'function') {
      onMapReady(mapInstance.current);
    }

    // Fetch store data from backend
    fetch('https://grocgenie.duckdns.org/api/all-stores-with-coords')
      .then(res => res.json())
      .then(stores => {
        stores.forEach(store => {
          if (store.latitude && store.longitude) {
            L.marker([store.latitude, store.longitude])
              .addTo(mapInstance.current)
              .bindPopup(`<b>${store.store_name}</b><br>${store.address || ''}`);
          }
        });
      })
      .catch(err => {
        console.error('Failed to load stores:', err);
      });
  }, []);

  return (
    <div style={{ width: '100%', height: '400px', borderRadius: '12px', margin: 'auto' }} ref={mapRef} id="store-map"></div>
  );
};

StoreMap.propTypes = {
  onMapReady: PropTypes.func
};

StoreMap.defaultProps = {
  onMapReady: null
};

export default StoreMap;
