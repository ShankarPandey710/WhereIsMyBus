const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Driver = require("./models/Driver");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const routeDataRemaining = [
  // TAMIL NADU
  {
    name: "Chennai to Madurai Pandian",
    numberOfStops: 4,
    stops: [
      { stopName: "Chennai CMBT (Koyambedu)", latitude: 13.0673, longitude: 80.2033, stopOrder: 1 },
      { stopName: "Tambaram", latitude: 12.9249, longitude: 80.1000, stopOrder: 2 },
      { stopName: "Tiruchirappalli Central", latitude: 10.7905, longitude: 78.7047, stopOrder: 3 },
      { stopName: "Madurai Mattuthavani", latitude: 9.9252, longitude: 78.1198, stopOrder: 4 }
    ],
    distanceKm: 460,
    estimatedTime: "8 hrs 30 mins"
  },
  {
    name: "Coimbatore to Salem Express",
    numberOfStops: 3,
    stops: [
      { stopName: "Coimbatore Gandhipuram", latitude: 11.0180, longitude: 76.9698, stopOrder: 1 },
      { stopName: "Erode Central", latitude: 11.3323, longitude: 77.7292, stopOrder: 2 },
      { stopName: "Salem New Bus Stand", latitude: 11.6666, longitude: 78.1384, stopOrder: 3 }
    ],
    distanceKm: 170,
    estimatedTime: "3 hrs 15 mins"
  },

  // KERALA
  {
    name: "Trivandrum to Kochi KSRTC Fast",
    numberOfStops: 4,
    stops: [
      { stopName: "Thiruvananthapuram Thampanoor", latitude: 8.4875, longitude: 76.9525, stopOrder: 1 },
      { stopName: "Kollam KSRTC", latitude: 8.8932, longitude: 76.6141, stopOrder: 2 },
      { stopName: "Alappuzha KSRTC", latitude: 9.4981, longitude: 76.3388, stopOrder: 3 },
      { stopName: "Ernakulam KSRTC", latitude: 9.9701, longitude: 76.2842, stopOrder: 4 }
    ],
    distanceKm: 210,
    estimatedTime: "5 hrs 00 mins"
  },
  {
    name: "Kochi to Kozhikode Malabar",
    numberOfStops: 3,
    stops: [
      { stopName: "Ernakulam KSRTC", latitude: 9.9701, longitude: 76.2842, stopOrder: 1 },
      { stopName: "Thrissur KSRTC", latitude: 10.5276, longitude: 76.2144, stopOrder: 2 },
      { stopName: "Kozhikode KSRTC", latitude: 11.2588, longitude: 75.7804, stopOrder: 3 }
    ],
    distanceKm: 180,
    estimatedTime: "4 hrs 30 mins"
  },

  // GUJARAT
  {
    name: "Ahmedabad to Rajkot Saurashtra Line",
    numberOfStops: 3,
    stops: [
      { stopName: "Ahmedabad Geeta Mandir", latitude: 23.0135, longitude: 72.5901, stopOrder: 1 },
      { stopName: "Surendranagar", latitude: 21.7224, longitude: 71.6375, stopOrder: 2 },
      { stopName: "Rajkot Central", latitude: 22.3039, longitude: 70.8022, stopOrder: 3 }
    ],
    distanceKm: 215,
    estimatedTime: "4 hrs 15 mins"
  },
  {
    name: "Surat to Vadodara Commuter",
    numberOfStops: 2,
    stops: [
      { stopName: "Surat Central", latitude: 21.1702, longitude: 72.8311, stopOrder: 1 },
      { stopName: "Vadodara Central", latitude: 22.3072, longitude: 73.1812, stopOrder: 2 }
    ],
    distanceKm: 153,
    estimatedTime: "3 hrs 00 mins"
  },

  // RAJASTHAN
  {
    name: "Jaipur to Udaipur Mewar Premium",
    numberOfStops: 4,
    stops: [
      { stopName: "Jaipur Sindhi Camp", latitude: 26.9239, longitude: 75.8267, stopOrder: 1 },
      { stopName: "Ajmer Bus Stand", latitude: 26.4499, longitude: 74.6399, stopOrder: 2 },
      { stopName: "Bhilwara Bus Stand", latitude: 25.3463, longitude: 74.6364, stopOrder: 3 },
      { stopName: "Udaipur City Bus Station", latitude: 24.5854, longitude: 73.7125, stopOrder: 4 }
    ],
    distanceKm: 395,
    estimatedTime: "7 hrs 30 mins"
  },
  {
    name: "Jodhpur to Bikaner Desert Coach",
    numberOfStops: 2,
    stops: [
      { stopName: "Jodhpur Paota", latitude: 26.2389, longitude: 73.0243, stopOrder: 1 },
      { stopName: "Bikaner KEM Road", latitude: 28.0229, longitude: 73.3119, stopOrder: 2 }
    ],
    distanceKm: 250,
    estimatedTime: "5 hrs 00 mins"
  },

  // PUNJAB & HARYANA
  {
    name: "Chandigarh to Amritsar Express",
    numberOfStops: 4,
    stops: [
      { stopName: "Chandigarh ISBT 43", latitude: 30.7220, longitude: 76.7483, stopOrder: 1 },
      { stopName: "Ludhiana ISBT", latitude: 30.9010, longitude: 75.8523, stopOrder: 2 },
      { stopName: "Jalandhar City Bus Stand", latitude: 31.3260, longitude: 75.5762, stopOrder: 3 },
      { stopName: "Amritsar ISBT", latitude: 31.6340, longitude: 74.8723, stopOrder: 4 }
    ],
    distanceKm: 230,
    estimatedTime: "4 hrs 20 mins"
  },
  {
    name: "Ambala to Panipat Highway Route",
    numberOfStops: 3,
    stops: [
      { stopName: "Ambala Cantt", latitude: 30.3340, longitude: 76.8400, stopOrder: 1 },
      { stopName: "Karnal Bus Stand", latitude: 29.6857, longitude: 76.9905, stopOrder: 2 },
      { stopName: "Panipat ISBT", latitude: 29.3909, longitude: 76.9635, stopOrder: 3 }
    ],
    distanceKm: 110,
    estimatedTime: "2 hrs 00 mins"
  },

  // WEST BENGAL
  {
    name: "Kolkata to Durgapur Coal Route",
    numberOfStops: 3,
    stops: [
      { stopName: "Kolkata Esplanade", latitude: 22.5645, longitude: 88.3433, stopOrder: 1 },
      { stopName: "Burdwan", latitude: 23.2324, longitude: 87.8615, stopOrder: 2 },
      { stopName: "Durgapur City Center", latitude: 23.5204, longitude: 87.3119, stopOrder: 3 }
    ],
    distanceKm: 175,
    estimatedTime: "3 hrs 30 mins"
  },

  // MADHYA PRADESH
  {
    name: "Bhopal to Gwalior Central Line",
    numberOfStops: 3,
    stops: [
      { stopName: "Bhopal ISBT", latitude: 23.2325, longitude: 77.4418, stopOrder: 1 },
      { stopName: "Guna", latitude: 24.6465, longitude: 77.3188, stopOrder: 2 },
      { stopName: "Gwalior Bus Stand", latitude: 26.2124, longitude: 78.1772, stopOrder: 3 }
    ],
    distanceKm: 410,
    estimatedTime: "8 hrs 00 mins"
  }
];

const seedRemainingStatesData = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for Remaining States Seeding");

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log("No admins found, please run seed.js first");
      process.exit(1);
    }
    const admin = admins[0];

    // Seed Routes
    const createdRoutes = await Route.create(
      routeDataRemaining.map(r => ({ ...r, adminId: admin._id }))
    );
    console.log(`✅ Seeded ${createdRoutes.length} new state routes`);

    const randomId = Math.floor(Math.random() * 100000);
    
    // Create generic drivers
    const dummyDrivers = Array.from({ length: 30 }).map((_, i) => ({
      name: `RState_Driver_${randomId}_${i}`,
      email: `driver_rem_state_${randomId}_${i}@intercity.com`,
      password: "Password123!",
      licenseNumber: `DL-REM-${randomId}-${i}`,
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
            busNumber: `RST-RTC-${randomId}-${i+1}S`,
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
                busNumber: `RST-RTC-${randomId}-${i+1}L`,
                capacity: 50,
                adminId: admin._id,
                route: route._id,
                driver: drivers[driverIndex]._id,
                status: "ongoing",
                tripStatus: "in-progress",
                currentLocation: {
                    lat: route.stops[0].latitude + 0.005,
                    lng: route.stops[0].longitude + 0.005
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

    console.log(`✅ Seeded ${buses.length} state buses and ${drivers.length} drivers`);
    console.log("✅ REMAINING STATES DATA SEEDED SUCCESSFULLY");
    process.exit(0);

  } catch (error) {
    console.error("Error seeding remaining state data:", error);
    process.exit(1);
  }
};

seedRemainingStatesData();
