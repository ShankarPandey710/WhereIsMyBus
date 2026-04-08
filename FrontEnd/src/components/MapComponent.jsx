import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';

// Fix for default Leaflet icon issue in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icon for buses
const busIcon = new L.Icon({
  iconUrl: 'https://img.icons8.com/color/48/000000/bus.png',
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
});

// Custom icon for stops
const stopIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Utility component to dynamically update map center and zoom
const MapUpdater = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, zoom || map.getZoom(), { animate: true });
    }
  }, [center, zoom, map]);
  return null;
};

export default function MapComponent({ 
  buses = [], 
  routeStops = [], 
  center = [20.5937, 78.9629], // Default India
  zoom = 5,
  className = "w-full h-full min-h-[400px] rounded-xl shadow-lg z-0"
}) {
  
  // Calculate polyline positions from stops
  const polylinePositions = routeStops
    .filter(s => s.latitude && s.longitude)
    .map(s => [s.latitude, s.longitude]);

  return (
    <div className={className} style={{ position: 'relative', zIndex: 0 }}>
      <MapContainer 
        center={center} 
        zoom={zoom} 
        style={{ height: '100%', width: '100%', borderRadius: 'inherit', minHeight: 'inherit' }}
        scrollWheelZoom={true}
      >
        <MapUpdater center={center} zoom={zoom} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Draw Route Line */}
        {polylinePositions.length > 0 && (
          <Polyline positions={polylinePositions} color="#3b82f6" weight={5} opacity={0.7} />
        )}

        {/* Draw Stops */}
        {routeStops.map((stop, idx) => (
          stop.latitude && stop.longitude && (
            <Marker key={`stop-${idx}`} position={[stop.latitude, stop.longitude]} icon={stopIcon}>
              <Popup>
                <div className="font-semibold text-gray-800">{stop.stopName}</div>
                {stop.stopOrder && <div className="text-xs text-gray-500 mt-1">Stop {stop.stopOrder}</div>}
              </Popup>
            </Marker>
          )
        ))}

        {/* Draw Buses */}
        {buses.map((bus) => {
          // Bus object might have lat/lng or currentLocation.lat/lng
          const lat = bus.currentLocation?.lat || bus.lat;
          const lng = bus.currentLocation?.lng || bus.lng;
          
          if (!lat || !lng) return null;

          return (
            <Marker key={bus._id || bus.busNumber} position={[lat, lng]} icon={busIcon}>
              <Popup>
                <div className="flex flex-col gap-1 min-w-[150px]">
                  <div className="font-bold text-blue-600 text-lg border-b pb-1 mb-1">{bus.busNumber}</div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Speed:</span> 
                    <span className="font-medium">{Math.round(bus.speed || 0)} km/h</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Passengers:</span> 
                    <span className="font-medium">{bus.passengers || 0}</span>
                  </div>
                  <div className="flex justify-between text-sm pt-1 mt-1 border-t">
                    <span className="text-gray-500">Status:</span> 
                    <span className={`font-medium capitalize ${
                      bus.status === 'active' || bus.status === 'ongoing' ? 'text-green-600' : 'text-amber-600'
                    }`}>
                      {bus.status || 'Unknown'}
                    </span>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
