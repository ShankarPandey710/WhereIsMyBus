const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Driver = require("./models/Driver");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const routeDataAP = [
  // Major Inter-city in AP
  {
    name: "Visakhapatnam to Vijayawada Premium",
    numberOfStops: 5,
    stops: [
      { stopName: "Visakhapatnam Dwaraka", latitude: 17.7294, longitude: 83.3086, stopOrder: 1 },
      { stopName: "Anakapalle", latitude: 17.6896, longitude: 83.0024, stopOrder: 2 },
      { stopName: "Tuni", latitude: 16.9033, longitude: 82.2680, stopOrder: 3 },
      { stopName: "Rajahmundry RTC Complex", latitude: 17.0005, longitude: 81.8040, stopOrder: 4 },
      { stopName: "Vijayawada PNBS", latitude: 16.5050, longitude: 80.6276, stopOrder: 5 }
    ],
    distanceKm: 350,
    estimatedTime: "6 hrs 30 mins"
  },
  {
    name: "Vijayawada to Tirupati Express",
    numberOfStops: 4,
    stops: [
      { stopName: "Vijayawada PNBS", latitude: 16.5050, longitude: 80.6276, stopOrder: 1 },
      { stopName: "Guntur NTR Bus Station", latitude: 16.3067, longitude: 80.4365, stopOrder: 2 },
      { stopName: "Ongole RTC Bus Stand", latitude: 15.5057, longitude: 80.0499, stopOrder: 3 },
      { stopName: "Nellore RTC Bus Stand", latitude: 14.4426, longitude: 79.9865, stopOrder: 4 },
      { stopName: "Tirupati Central", latitude: 13.6288, longitude: 79.4192, stopOrder: 5 }
    ],
    distanceKm: 420,
    estimatedTime: "7 hrs 45 mins"
  },
  {
    name: "Kurnool to Anantapur Rayalaseema Route",
    numberOfStops: 4,
    stops: [
      { stopName: "Kurnool New Bus Stand", latitude: 15.8281, longitude: 78.0373, stopOrder: 1 },
      { stopName: "Dhone", latitude: 15.3957, longitude: 77.8732, stopOrder: 2 },
      { stopName: "Guntakal RTC", latitude: 15.1674, longitude: 77.3842, stopOrder: 3 },
      { stopName: "Anantapur Old Bus Stand", latitude: 14.6819, longitude: 77.6006, stopOrder: 4 }
    ],
    distanceKm: 150,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Kadapa to Tirupati Pilgrim Bus",
    numberOfStops: 3,
    stops: [
      { stopName: "Kadapa APSRTC", latitude: 14.4673, longitude: 78.8242, stopOrder: 1 },
      { stopName: "Rayachoti", latitude: 14.0558, longitude: 78.8529, stopOrder: 2 },
      { stopName: "Tirupati Central", latitude: 13.6288, longitude: 79.4192, stopOrder: 3 }
    ],
    distanceKm: 140,
    estimatedTime: "2 hrs 45 mins"
  },
  {
    name: "Rajahmundry to Kakinada Coastal Line",
    numberOfStops: 3,
    stops: [
      { stopName: "Rajahmundry RTC Complex", latitude: 17.0005, longitude: 81.8040, stopOrder: 1 },
      { stopName: "Samalkot", latitude: 17.0514, longitude: 82.1691, stopOrder: 2 },
      { stopName: "Kakinada APSRTC", latitude: 16.9891, longitude: 82.2475, stopOrder: 3 }
    ],
    distanceKm: 65,
    estimatedTime: "1 hr 30 mins"
  },
  {
    name: "Guntur to Tenali Commuter",
    numberOfStops: 3,
    stops: [
      { stopName: "Guntur NTR Bus Station", latitude: 16.3067, longitude: 80.4365, stopOrder: 1 },
      { stopName: "Vignan University", latitude: 16.2343, longitude: 80.5504, stopOrder: 2 },
      { stopName: "Tenali APSRTC", latitude: 16.2238, longitude: 80.6472, stopOrder: 3 }
    ],
    distanceKm: 28,
    estimatedTime: "50 mins"
  },
  {
     name: "Chittoor to Madanapalle",
     numberOfStops: 3,
     stops: [
       { stopName: "Chittoor RTC", latitude: 13.2172, longitude: 79.1003, stopOrder: 1 },
       { stopName: "Pileru", latitude: 13.6263, longitude: 78.9482, stopOrder: 2 },
       { stopName: "Madanapalle RTC", latitude: 13.5482, longitude: 78.5028, stopOrder: 3 }
     ],
     distanceKm: 100,
     estimatedTime: "2 hrs 10 mins"
  },
  {
     name: "Srikakulam to Vizianagaram Intercity",
     numberOfStops: 2,
     stops: [
       { stopName: "Srikakulam RTC", latitude: 18.2949, longitude: 83.8938, stopOrder: 1 },
       { stopName: "Vizianagaram RTC Complex", latitude: 18.1133, longitude: 83.3977, stopOrder: 2 }
     ],
     distanceKm: 70,
     estimatedTime: "1 hr 45 mins"
  },
  {
     name: "Eluru to Machilipatnam Direct",
     numberOfStops: 3,
     stops: [
       { stopName: "Eluru Old Bus Stand", latitude: 16.7107, longitude: 81.1031, stopOrder: 1 },
       { stopName: "Gudivada RTC", latitude: 16.4357, longitude: 80.9926, stopOrder: 2 },
       { stopName: "Machilipatnam RTC", latitude: 16.1783, longitude: 81.1328, stopOrder: 3 }
     ],
     distanceKm: 85,
     estimatedTime: "2 hrs 00 mins"
  },
  {
     name: "Ongole to Narasaraopet Route",
     numberOfStops: 3,
     stops: [
       { stopName: "Ongole RTC Bus Stand", latitude: 15.5057, longitude: 80.0499, stopOrder: 1 },
       { stopName: "Chilakaluripet", latitude: 16.0892, longitude: 80.1671, stopOrder: 2 },
       { stopName: "Narasaraopet RTC", latitude: 16.2360, longitude: 80.0504, stopOrder: 3 }
     ],
     distanceKm: 95,
     estimatedTime: "2 hrs 15 mins"
  },
  {
     name: "Kurnool to Adoni Regular",
     numberOfStops: 3,
     stops: [
       { stopName: "Kurnool New Bus Stand", latitude: 15.8281, longitude: 78.0373, stopOrder: 1 },
       { stopName: "Yemmiganur", latitude: 15.7667, longitude: 77.4833, stopOrder: 2 },
       { stopName: "Adoni RTC", latitude: 15.6322, longitude: 77.2728, stopOrder: 3 }
     ],
     distanceKm: 105,
     estimatedTime: "2 hrs 30 mins"
  },
  {
     name: "Anantapur to Hindupur Border Route",
     numberOfStops: 3,
     stops: [
       { stopName: "Anantapur Old Bus Stand", latitude: 14.6819, longitude: 77.6006, stopOrder: 1 },
       { stopName: "Dharmavaram RTC", latitude: 14.4137, longitude: 77.7126, stopOrder: 2 },
       { stopName: "Hindupur APSRTC", latitude: 13.8267, longitude: 77.4913, stopOrder: 3 }
     ],
     distanceKm: 110,
     estimatedTime: "2 hrs 20 mins"
  }
];

const seedAPData = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for Andhra Pradesh Seeding");

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log("No admins found, please run seed.js first");
      process.exit(1);
    }
    const admin = admins[0];

    // Seed Routes
    const createdRoutes = await Route.create(
      routeDataAP.map(r => ({ ...r, adminId: admin._id }))
    );
    console.log(`✅ Seeded ${createdRoutes.length} Andhra Pradesh routes`);

    const randomId = Math.floor(Math.random() * 100000);
    
    // Create generic drivers for AP
    const dummyDrivers = Array.from({ length: 30 }).map((_, i) => ({
      name: `AP_Driver_${randomId}_${i}`,
      email: `driver_ap_${randomId}_${i}@intercity.com`,
      password: "Password123!",
      licenseNumber: `DL-AP-${randomId}-${i}`,
      phone: `+91-80${randomId.toString().padStart(5, '0')}${(i % 100).toString().padStart(3, '0')}`.substring(0, 14),
      experience: Math.floor(Math.random() * 10) + 2,
      adminId: admin._id,
      isActive: true
    }));
    const drivers = await Driver.create(dummyDrivers);

    // Create buses (2 per route)
    const buses = [];
    let driverIndex = 0;

    for (let i = 0; i < createdRoutes.length; i++) {
        const route = createdRoutes[i];

        // 1st Bus: Offline/Scheduled
        const bus1 = await Bus.create({
            busNumber: `AP-RTC-${randomId}-${i+1}S`,
            capacity: 45,
            adminId: admin._id,
            route: route._id,
            driver: drivers[driverIndex]._id,
            status: "offline",
            tripStatus: "not-started",
            scheduledDepartureTime: new Date(Date.now() + (i+1) * 3600000)
        });
        drivers[driverIndex].assignedBus = bus1._id;
        await drivers[driverIndex].save();
        buses.push(bus1);
        driverIndex++;

        // 2nd Bus: Active/Ongoing
        if (driverIndex < drivers.length) {
            const bus2 = await Bus.create({
                busNumber: `AP-RTC-${randomId}-${i+1}L`,
                capacity: 50,
                adminId: admin._id,
                route: route._id,
                driver: drivers[driverIndex]._id,
                status: "ongoing",
                tripStatus: "in-progress",
                currentLocation: {
                    lat: route.stops[0].latitude + 0.015,
                    lng: route.stops[0].longitude + 0.015
                },
                speed: 40 + Math.floor(Math.random() * 25),
                passengers: 20 + Math.floor(Math.random() * 20),
                scheduledDepartureTime: new Date(Date.now() - 2 * 3600000)
            });
            drivers[driverIndex].assignedBus = bus2._id;
            await drivers[driverIndex].save();
            buses.push(bus2);
            driverIndex++;
        }
    }

    console.log(`✅ Seeded ${buses.length} AP buses and ${drivers.length} drivers`);
    console.log("✅ ANDHRA PRADESH DATA SEEDED SUCCESSFULLY");
    process.exit(0);

  } catch (error) {
    console.error("Error seeding AP data:", error);
    process.exit(1);
  }
};

seedAPData();
