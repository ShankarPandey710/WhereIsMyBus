import React, { useState, useRef, useEffect } from "react";
import socket from "../../socket";
import { getAssignedBus, startTrip, stopTrip } from "../../api/driverService";
import MapComponent from "../MapComponent";

const DriverPanel = () => {
  const [assignedBus, setAssignedBus] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [tripStatus, setTripStatus] = useState("not-started");
  const [currentLocation, setCurrentLocation] = useState(null);
  const intervalRef = useRef(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch assigned bus on mount
    const fetchAssignedBus = async () => {
      try {
        const data = await getAssignedBus();
        setAssignedBus(data.bus);
        setTripStatus(data.bus?.tripStatus || "not-started");
      } catch (err) {
        console.error("Error fetching assigned bus:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignedBus();

    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  const sendLocation = () => {
    if (!navigator.geolocation || !assignedBus) {
      console.error("Geolocation not supported or no bus assigned");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const speed = pos.coords.speed ? pos.coords.speed * 3.6 : 0; // Convert m/s to km/h

        setCurrentLocation({ lat: latitude, lng: longitude, speed: speed });

        // Emit location update via Socket.IO
        socket.emit("driverLocationUpdate", {
          busId: assignedBus._id,
          lat: latitude,
          lng: longitude,
          speed: speed,
        });

        console.log(`📍 Location sent: ${latitude}, ${longitude}`);
      },
      (err) => console.error("Geolocation error:", err),
      { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
    );
  };

  const handleStartTrip = async () => {
    if (!assignedBus) {
      alert("No bus assigned");
      return;
    }

    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;

        try {
          // Start trip via API
          await startTrip({ lat: latitude, lng: longitude });

          // Emit Socket.IO event
          socket.emit("busStarted", {
            busId: assignedBus._id,
            lat: latitude,
            lng: longitude,
          });

          // Start sending location updates
          sendLocation();
          const id = setInterval(sendLocation, 5000); // Every 5 seconds
          intervalRef.current = id;
          setIsTracking(true);
          setTripStatus("in-progress");
        } catch (err) {
          console.error("Error starting trip:", err);
          alert("Failed to start trip");
        }
      },
      (err) => {
        console.error("Geolocation error:", err);
        alert("Failed to get location");
      }
    );
  };

  const handleStopTrip = async () => {
    if (!assignedBus) return;

    try {
      await stopTrip();

      // Emit Socket.IO event
      socket.emit("busStopped", {
        busId: assignedBus._id,
      });

      // Stop location updates
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      setIsTracking(false);
      setTripStatus("completed");
    } catch (err) {
      console.error("Error stopping trip:", err);
      alert("Failed to stop trip");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  if (!assignedBus) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white/90 shadow-md rounded-lg p-6 max-w-md text-center">
          <h1 className="text-2xl font-bold mb-4">Driver Panel</h1>
          <p className="text-gray-600">No bus assigned. Please contact your administrator.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-6">
          
          {/* Dashboard Control Panel */}
          <div className="md:w-1/3 flex flex-col gap-6">
            <div className="bg-white shadow-xl shadow-red-900/5 rounded-2xl p-6 border border-slate-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <h1 className="text-xl font-bold text-slate-800">Driver Console</h1>
                  <p className="text-sm text-slate-500">Live Operation</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Assigned Vehicle</p>
                  <p className="font-bold text-lg text-slate-800">{assignedBus.busNumber}</p>
                </div>
                
                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <p className="text-sm text-slate-500 mb-1">Route Designation</p>
                  <p className="font-semibold text-slate-800">{assignedBus.route?.name || "N/A"}</p>
                </div>

                <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex justify-between items-center">
                  <span className="text-sm text-slate-500">System Status</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                    tripStatus === 'in-progress' ? 'bg-yellow-100 text-yellow-700' : 
                    tripStatus === 'completed' ? 'bg-slate-200 text-slate-700' : 
                    'bg-slate-100 text-slate-500'
                  }`}>
                    {tripStatus.replace('-', ' ')}
                  </span>
                </div>
              </div>

              {tripStatus === "not-started" || tripStatus === "completed" ? (
                <button
                  onClick={handleStartTrip}
                  className="w-full flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-4 rounded-xl hover:bg-red-700 transition font-bold shadow-lg shadow-red-600/20"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                  Commence Trip
                </button>
              ) : (
                <button
                  onClick={handleStopTrip}
                  className="w-full flex items-center justify-center gap-2 bg-red-500 text-white px-6 py-4 rounded-xl hover:bg-red-600 transition font-bold shadow-lg shadow-red-500/20"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd" /></svg>
                  Terminate Trip
                </button>
              )}

              {isTracking && (
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-100 rounded-xl">
                  <div className="flex items-start gap-3">
                    <span className="relative flex h-3 w-3 mt-1">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                    </span>
                    <div>
                      <h4 className="text-yellow-800 font-semibold text-sm">Live Broadcast Active</h4>
                      <p className="text-xs text-yellow-600 mt-1">GPS telemetry is transmitting every 5 seconds to command center.</p>
                      {currentLocation && (
                        <p className="text-xs text-yellow-700 mt-2 font-mono bg-yellow-100/50 p-1 rounded inline-block">
                          {currentLocation.lat.toFixed(5)}, {currentLocation.lng.toFixed(5)} | {Math.round(currentLocation.speed)} km/h
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Map View */}
          <div className="md:w-2/3">
            <div className="bg-white shadow-xl shadow-red-900/5 rounded-2xl border border-slate-100 overflow-hidden h-full min-h-[500px]">
              <MapComponent
                buses={currentLocation ? [{ ...assignedBus, currentLocation, status: 'active', speed: currentLocation.speed }] : []}
                routeStops={assignedBus.route?.stops || []}
                center={currentLocation ? [currentLocation.lat, currentLocation.lng] : assignedBus.route?.stops?.[0] ? [assignedBus.route.stops[0].latitude, assignedBus.route.stops[0].longitude] : [12.9772, 77.5683]}
                zoom={15}
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DriverPanel;



// import React, { useState, useRef, useContext } from "react";
// import { LocationContext } from "./LocationProvider";

// const DriverPanel = () => {
//   const [busId, setBusId] = useState("");
//   const [isTracking, setIsTracking] = useState(false);
//   const [capturedPhoto, setCapturedPhoto] = useState(null);
//   const intervalRef = useRef(null);
//   const videoRef = useRef(null);
//   const canvasRef = useRef(null);

//   const { setLocation } = useContext(LocationContext);

//   // Start webcam
//   const startCamera = async () => {
//     if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
//       try {
//         const stream = await navigator.mediaDevices.getUserMedia({ video: true });
//         videoRef.current.srcObject = stream;
//         videoRef.current.play();
//       } catch (err) {
//         console.error("Error accessing webcam:", err);
//       }
//     }
//   };

//   // Capture photo
//   const capturePhoto = () => {
//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     if (video && canvas) {
//       canvas.width = video.videoWidth;
//       canvas.height = video.videoHeight;
//       const ctx = canvas.getContext("2d");
//       ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
//       const dataUrl = canvas.toDataURL("image/png");
//       setCapturedPhoto(dataUrl);
//       return dataUrl;
//     }
//     return null;
//   };

//   const sendLocation = () => {
//     if (!navigator.geolocation) {
//       console.error("Geolocation not supported");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       async (pos) => {
//         const { latitude, longitude } = pos.coords;
//         console.log(`Sending location: ${latitude}, ${longitude}`);

//         // Capture a photo each time we send location (for demo)
//         const photoData = capturePhoto();

//         try {
//           const res = await fetch("http://localhost:4000/api/update-location", {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify({
//               busId,
//               latitude,
//               longitude,
//               timestamp: new Date().toISOString(),
//               photo: photoData, // send photo data
//             }),
//           });
//           console.log("✅ Location (and photo) sent successfully");
//           const response = await res.json();
//           setLocation(response);
//           localStorage.setItem("busLocation", JSON.stringify(response));
//           console.log(response);
//         } catch (err) {
//           console.error("Error sending location:", err);
//         }
//       },
//       (err) => console.error("Geolocation error:", err),
//       { enableHighAccuracy: true, maximumAge: 0, timeout: 15000 }
//     );
//   };

//   const startTracking = () => {
//     if (!busId) {
//       alert("Please enter Bus ID (e.g. R101-B)");
//       return;
//     }
//     startCamera(); // start camera
//     sendLocation();
//     const id = setInterval(sendLocation, 2000);
//     intervalRef.current = id;
//     setIsTracking(true);
//   };

//   const stopTracking = () => {
//     if (intervalRef.current) {
//       clearInterval(intervalRef.current);
//       intervalRef.current = null;
//     }
//     // Stop webcam stream
//     if (videoRef.current && videoRef.current.srcObject) {
//       const tracks = videoRef.current.srcObject.getTracks();
//       tracks.forEach((track) => track.stop());
//     }
//     setIsTracking(false);
//     console.log("🛑 Stopped tracking");
//   };

//   return (
//     <div
//       className="relative min-h-screen flex items-center justify-center font-sans bg-contain bg-center bg-no-repeat"
//       style={{
//         backgroundImage:
//           "url('./Screenshot_2025-09-10_195914-removebg-preview(1).png')",
//       }}
//     >
//       {/* Main content */}
//       <div className="relative z-20 bg-white/90 shadow-md rounded-lg p-6 w-full max-w-md text-center">
//         <h1 className="text-2xl font-bold mb-4">Driver Panel</h1>

//         <input
//           type="text"
//           placeholder="Enter Bus ID (e.g. R101-B)"
//           value={busId}
//           onChange={(e) => setBusId(e.target.value)}
//           className="w-full p-2 border rounded mb-4"
//         />

//         {!isTracking ? (
//           <button
//             onClick={startTracking}
//             className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
//           >
//             Start Tracking
//           </button>
//         ) : (
//           <button
//             onClick={stopTracking}
//             className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 w-full"
//           >
//             Stop Tracking
//           </button>
//         )}

//         {isTracking && (
//           <p className="text-green-600 mt-4 font-semibold">
//             ✅ Live location & photo is being sent for Bus {busId} every 2 seconds
//           </p>
//         )}

//         {/* Webcam preview */}
//         {isTracking && (
//           <div className="mt-4">
//             <video ref={videoRef} className="w-full rounded border" />
//             <canvas ref={canvasRef} className="hidden" />
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DriverPanel;
