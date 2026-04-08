import React from 'react';
import MapComponent from '../MapComponent';

const LiveFleetMap = ({ buses }) => {
    // Collect all stops from buses' routes to show on map
    const routeStops = buses.reduce((acc, bus) => {
        if (bus.route && bus.route.stops) {
            acc.push(...bus.route.stops);
        }
        return acc;
    }, []);

    // Center map around first bus or default
    const center = buses.length > 0 && buses[0].currentLocation && buses[0].currentLocation.lat
        ? [buses[0].currentLocation.lat, buses[0].currentLocation.lng]
        : buses.length > 0 && buses[0].lat
        ? [buses[0].lat, buses[0].lng]
        : [12.9772, 77.5683]; // Default to Bangalore (Majestic) since seed data is there

    return (
        <div className="w-full h-full bg-white rounded-lg overflow-hidden border border-gray-100">
            <MapComponent 
                buses={buses} 
                routeStops={routeStops} 
                center={center} 
                zoom={12} 
                className="w-full h-full min-h-[400px] z-0"
            />
        </div>
    );
};

export default LiveFleetMap;