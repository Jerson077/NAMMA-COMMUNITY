import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Fridge } from '../../types';
import { useNavigate } from 'react-router-dom';

// Fix for Leaflet marker icons
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
});

interface FridgeMapProps {
  fridges: Fridge[];
  center?: [number, number]; // [latitude, longitude]
  zoom?: number;
  height?: string;
}

const FridgeMap: React.FC<FridgeMapProps> = ({ 
  fridges, 
  center = [13.0827, 80.2707], // Chennai center as default
  zoom = 12,
  height = '500px'
}) => {
  const navigate = useNavigate();

  return (
    <div style={{ height }}>
      <MapContainer 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={true} 
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {fridges.map(fridge => (
          <Marker 
            key={fridge.id} 
            position={[fridge.latitude, fridge.longitude]}
            eventHandlers={{
              click: () => {
                navigate(`/fridges/${fridge.id}`);
              }
            }}
          >
            <Popup>
              <div>
                <h3 className="font-bold">{fridge.name}</h3>
                <p className="text-sm">{fridge.address}</p>
                <p className="text-sm mt-1">
                  Status: <span className={`
                    ${fridge.status === 'operational' ? 'text-green-600' : 
                     fridge.status === 'maintenance' ? 'text-yellow-600' : 'text-red-600'}
                    font-medium
                  `}>
                    {fridge.status === 'operational' ? 'Operational' :
                     fridge.status === 'maintenance' ? 'Under Maintenance' : 'Offline'}
                  </span>
                </p>
                <p className="text-sm">Capacity: {fridge.current_fill}/{fridge.capacity} items</p>
                <button 
                  className="mt-2 text-sm text-blue-500 hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/fridges/${fridge.id}`);
                  }}
                >
                  View Details
                </button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default FridgeMap;