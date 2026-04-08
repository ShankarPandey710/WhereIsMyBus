const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { io } = require("socket.io-client");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const startGlobalSimulation = async () => {
  await connectDB();
  
  // Find all active buses anywhere in India
  const buses = await Bus.find({ status: { $in: ["ongoing", "active"] }, tripStatus: "in-progress" }).populate("route");
  
  if (buses.length === 0) {
    console.log("No active buses found in the entire country.");
    process.exit(1);
  }

  console.log(`🌍 MAPPED ${buses.length} ACTIVE BUSES NATIONWIDE.`);
  console.log(`🚀 IGNITING GLOBAL REAL-TIME WEBSOCKET DAEMON...`);

  // Connect to the local backend WebSocket server
  const socket = io("http://localhost:5000");

  // Initialize individual physics bounds for every single active bus
  const fleetState = buses.map(bus => {
    let closestIndex = 0;
    let minDist = Infinity;
    const loc = bus.currentLocation && bus.currentLocation.lat ? bus.currentLocation : { lat: bus.route.stops[0].latitude, lng: bus.route.stops[0].longitude };
    
    bus.route.stops.forEach((stop, idx) => {
      const dist = Math.sqrt(Math.pow(stop.latitude - loc.lat, 2) + Math.pow(stop.longitude - loc.lng, 2));
      if (dist < minDist) {
        minDist = dist;
        closestIndex = idx;
      }
    });

    let nextIndex = closestIndex + 1;
    if (nextIndex >= bus.route.stops.length) nextIndex = bus.route.stops.length - 1;

    return {
      busId: bus._id.toString(),
      busNumber: bus.busNumber,
      route: bus.route,
      currentLat: loc.lat,
      currentLng: loc.lng,
      currentIndex: closestIndex,
      nextIndex: nextIndex,
      stepsTaken: 0,
      trafficHaltSteps: 0
    };
  });

  socket.on("connect", () => {
    console.log("✅ WebSocket Connected! Unleashing GPS payloads across India every 3 seconds...\n");

    // The Main Server Physics Loop
    setInterval(() => {
      let broadcastCount = 0;

      fleetState.forEach(state => {
        // Teleport bus back to the origin for endless realistic demo loops
        if (state.currentIndex === state.route.stops.length - 1) {
          state.currentIndex = 0;
          state.nextIndex = 1;
          state.currentLat = state.route.stops[0].latitude;
          state.currentLng = state.route.stops[0].longitude;
        }

        const nextStop = state.route.stops[state.nextIndex];
        const targetLat = nextStop.latitude;
        const targetLng = nextStop.longitude;

        const latDiff = targetLat - state.currentLat;
        const lngDiff = targetLng - state.currentLng;
        const distToTarget = Math.sqrt(latDiff * latDiff + lngDiff * lngDiff);

        let currentSpeed = 30 + Math.random() * 30; // 30-60 km/h

        // 10% chance a bus will hit a brutal traffic jam and sit dead still
        if (state.trafficHaltSteps > 0) {
          currentSpeed = 0;
          state.trafficHaltSteps--;
        } else if (Math.random() < 0.10) {
          state.trafficHaltSteps = Math.floor(Math.random() * 3) + 2; // halt for a solid 2-4 ticks to force the React UI to flag it
          currentSpeed = 0;
        }

        // Only physically interpolate its map coordinates if the speed is active
        if (currentSpeed > 0) {
          // If we reached the exact stop coordinates, increment target safely
          if (distToTarget < 0.005) {
            state.currentIndex = state.nextIndex;
            if (state.nextIndex < state.route.stops.length - 1) {
               state.nextIndex++;
            }
          } else {
            // Traverse 3% of the remaining distance per tick for dramatically smooth React-Leaflet animations
            state.currentLat += latDiff * 0.03;
            state.currentLng += lngDiff * 0.03;
          }
        }

        // Fire to the UI
        socket.emit("driverLocationUpdate", {
          busId: state.busId,
          lat: state.currentLat,
          lng: state.currentLng,
          speed: currentSpeed
        });

        broadcastCount++;
      });
      
      process.stdout.write(`\r📡 Synced live physics constraints & pushed telemetry for [${broadcastCount}] active buses...`);
    }, 3000);
  });
};

startGlobalSimulation();
