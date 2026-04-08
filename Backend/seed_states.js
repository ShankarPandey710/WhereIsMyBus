const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Driver = require("./models/Driver");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const routeDataStates = [
  // DELHI NCR
  {
    name: "Delhi Inner Ring Road Circular",
    numberOfStops: 5,
    stops: [
      { stopName: "Delhi ISBT Kashmere Gate", latitude: 28.6654, longitude: 77.2290, stopOrder: 1 },
      { stopName: "Old Delhi Railway Station", latitude: 28.6619, longitude: 77.2274, stopOrder: 2 },
      { stopName: "Connaught Place", latitude: 28.6304, longitude: 77.2177, stopOrder: 3 },
      { stopName: "India Gate", latitude: 28.6129, longitude: 77.2295, stopOrder: 4 },
      { stopName: "Delhi Sarai Kale Khan", latitude: 28.5872, longitude: 77.2618, stopOrder: 5 }
    ],
    distanceKm: 18,
    estimatedTime: "1 hr 10 mins"
  },
  {
    name: "Delhi Airport Express",
    numberOfStops: 4,
    stops: [
      { stopName: "New Delhi Railway Station", latitude: 28.6428, longitude: 77.2207, stopOrder: 1 },
      { stopName: "Dhaula Kuan", latitude: 28.5842, longitude: 77.1708, stopOrder: 2 },
      { stopName: "Mahipalpur", latitude: 28.5400, longitude: 77.1200, stopOrder: 3 },
      { stopName: "IGI Airport", latitude: 28.5562, longitude: 77.1000, stopOrder: 4 }
    ],
    distanceKm: 22,
    estimatedTime: "45 mins"
  },
  {
    name: "Trans-Yamuna NCR Route",
    numberOfStops: 4,
    stops: [
      { stopName: "ITO", latitude: 28.6275, longitude: 77.2431, stopOrder: 1 },
      { stopName: "Laxmi Nagar", latitude: 28.6333, longitude: 77.2833, stopOrder: 2 },
      { stopName: "Preet Vihar", latitude: 28.6200, longitude: 77.2900, stopOrder: 3 },
      { stopName: "Delhi Anand Vihar ISBT", latitude: 28.6496, longitude: 77.3160, stopOrder: 4 }
    ],
    distanceKm: 12,
    estimatedTime: "40 mins"
  },
  {
    name: "West Delhi Commuter",
    numberOfStops: 4,
    stops: [
      { stopName: "Rohini", latitude: 28.7200, longitude: 77.1200, stopOrder: 1 },
      { stopName: "Pitampura", latitude: 28.6900, longitude: 77.1300, stopOrder: 2 },
      { stopName: "Janakpuri", latitude: 28.6200, longitude: 77.0900, stopOrder: 3 },
      { stopName: "Dwarka Sector 21", latitude: 28.5500, longitude: 77.0500, stopOrder: 4 }
    ],
    distanceKm: 25,
    estimatedTime: "1 hr 15 mins"
  },

  // UTTAR PRADESH
  {
    name: "Lucknow City Express",
    numberOfStops: 3,
    stops: [
      { stopName: "Lucknow Alambagh", latitude: 26.8155, longitude: 80.8986, stopOrder: 1 },
      { stopName: "Lucknow Kaiserbagh", latitude: 26.8467, longitude: 80.9462, stopOrder: 2 },
      { stopName: "Rae Bareli", latitude: 26.2306, longitude: 81.2403, stopOrder: 3 }
    ],
    distanceKm: 85,
    estimatedTime: "2 hrs 00 mins"
  },
  {
    name: "Kanpur to Allahabad Intercity",
    numberOfStops: 3,
    stops: [
      { stopName: "Kanpur Jhakarkati", latitude: 26.4499, longitude: 80.3319, stopOrder: 1 },
      { stopName: "Mirzapur", latitude: 25.1484, longitude: 82.5694, stopOrder: 2 },
      { stopName: "Allahabad Civil Lines", latitude: 25.4484, longitude: 81.8334, stopOrder: 3 }
    ],
    distanceKm: 200,
    estimatedTime: "4 hrs 30 mins"
  },
  {
    name: "Varanasi Heritage Route",
    numberOfStops: 3,
    stops: [
      { stopName: "Gorakhpur KSRTC", latitude: 26.7588, longitude: 83.3697, stopOrder: 1 },
      { stopName: "Basti", latitude: 26.7903, longitude: 82.8197, stopOrder: 2 },
      { stopName: "Varanasi Cantt", latitude: 25.3340, longitude: 82.9818, stopOrder: 3 }
    ],
    distanceKm: 195,
    estimatedTime: "4 hrs 15 mins"
  },

  // MAHARASHTRA / MUMBAI
  {
    name: "Mumbai South Coast Line",
    numberOfStops: 5,
    stops: [
      { stopName: "Colaba", latitude: 18.9067, longitude: 72.8147, stopOrder: 1 },
      { stopName: "Nariman Point", latitude: 18.9200, longitude: 72.8300, stopOrder: 2 },
      { stopName: "Marine Drive", latitude: 18.9400, longitude: 72.8250, stopOrder: 3 },
      { stopName: "Churchgate", latitude: 18.9300, longitude: 72.8300, stopOrder: 4 },
      { stopName: "CST Station", latitude: 18.9400, longitude: 72.8350, stopOrder: 5 }
    ],
    distanceKm: 8,
    estimatedTime: "30 mins"
  },
  {
    name: "Mumbai Western Suburbs",
    numberOfStops: 6,
    stops: [
      { stopName: "Bandra", latitude: 19.0600, longitude: 72.8300, stopOrder: 1 },
      { stopName: "Santacruz", latitude: 19.0800, longitude: 72.8400, stopOrder: 2 },
      { stopName: "Vile Parle", latitude: 19.1000, longitude: 72.8500, stopOrder: 3 },
      { stopName: "Andheri", latitude: 19.1136, longitude: 72.8697, stopOrder: 4 },
      { stopName: "Versova", latitude: 19.1200, longitude: 72.8200, stopOrder: 5 },
      { stopName: "Juhu", latitude: 19.1100, longitude: 72.8300, stopOrder: 6 }
    ],
    distanceKm: 15,
    estimatedTime: "50 mins"
  },
  {
    name: "Mumbai Eastern Commuter",
    numberOfStops: 5,
    stops: [
      { stopName: "Sion", latitude: 19.0400, longitude: 72.8600, stopOrder: 1 },
      { stopName: "Kurla", latitude: 19.0700, longitude: 72.8800, stopOrder: 2 },
      { stopName: "Vikhroli", latitude: 19.1100, longitude: 72.9400, stopOrder: 3 },
      { stopName: "Bhandup", latitude: 19.1400, longitude: 72.9300, stopOrder: 4 },
      { stopName: "Thane", latitude: 19.2183, longitude: 72.9781, stopOrder: 5 }
    ],
    distanceKm: 22,
    estimatedTime: "1 hr 05 mins"
  },

  // KARNATAKA
  {
    name: "Bangalore Central Loop",
    numberOfStops: 5,
    stops: [
      { stopName: "Kempegowda Bus Stand", latitude: 12.9750, longitude: 77.5700, stopOrder: 1 },
      { stopName: "Vidhana Soudha", latitude: 12.9794, longitude: 77.5908, stopOrder: 2 },
      { stopName: "Corporation Circle", latitude: 12.9716, longitude: 77.5946, stopOrder: 3 },
      { stopName: "Richmond Circle", latitude: 12.9616, longitude: 77.6016, stopOrder: 4 },
      { stopName: "Trinity Circle", latitude: 12.9650, longitude: 77.6200, stopOrder: 5 }
    ],
    distanceKm: 10,
    estimatedTime: "40 mins"
  },
  {
    name: "Bangalore IT Corridor",
    numberOfStops: 4,
    stops: [
      { stopName: "Koramangala", latitude: 12.9352, longitude: 77.6245, stopOrder: 1 },
      { stopName: "HSR Layout", latitude: 12.9100, longitude: 77.6500, stopOrder: 2 },
      { stopName: "Bommanahalli", latitude: 12.8900, longitude: 77.6800, stopOrder: 3 },
      { stopName: "Electronic City", latitude: 12.8456, longitude: 77.6633, stopOrder: 4 }
    ],
    distanceKm: 15,
    estimatedTime: "50 mins"
  },
  {
    name: "Bangalore North Line",
    numberOfStops: 4,
    stops: [
      { stopName: "Hebbal", latitude: 13.0350, longitude: 77.5970, stopOrder: 1 },
      { stopName: "Yelahanka", latitude: 13.1000, longitude: 77.6000, stopOrder: 2 },
      { stopName: "Bagalur Cross", latitude: 13.1500, longitude: 77.6500, stopOrder: 3 },
      { stopName: "Devanahalli", latitude: 13.2470, longitude: 77.7100, stopOrder: 4 }
    ],
    distanceKm: 28,
    estimatedTime: "55 mins"
  },

  // BIHAR
  {
    name: "Patna Ganga Highway",
    numberOfStops: 3,
    stops: [
      { stopName: "Ara", latitude: 25.5562, longitude: 84.6644, stopOrder: 1 },
      { stopName: "Chhapra", latitude: 25.7796, longitude: 84.7495, stopOrder: 2 },
      { stopName: "Patna Gandhi Maidan", latitude: 25.6186, longitude: 85.1412, stopOrder: 3 }
    ],
    distanceKm: 75,
    estimatedTime: "2 hrs 00 mins"
  },
  {
    name: "Bihar Fast Passenger",
    numberOfStops: 3,
    stops: [
      { stopName: "Patna Gandhi Maidan", latitude: 25.6186, longitude: 85.1412, stopOrder: 1 },
      { stopName: "Begusarai", latitude: 25.4190, longitude: 86.1308, stopOrder: 2 },
      { stopName: "Bhagalpur", latitude: 25.2425, longitude: 86.9842, stopOrder: 3 }
    ],
    distanceKm: 220,
    estimatedTime: "5 hrs 30 mins"
  },
  {
    name: "North Bihar Express",
    numberOfStops: 3,
    stops: [
      { stopName: "Muzaffarpur", latitude: 26.1209, longitude: 85.3647, stopOrder: 1 },
      { stopName: "Darbhanga", latitude: 26.1542, longitude: 85.8918, stopOrder: 2 },
      { stopName: "Katihar", latitude: 25.5393, longitude: 87.5645, stopOrder: 3 }
    ],
    distanceKm: 240,
    estimatedTime: "6 hrs 00 mins"
  }
];

const seedStatesData = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for Multi-State Seeding");

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log("No admins found, please run seed.js first");
      process.exit(1);
    }
    const admin = admins[0];

    // Seed Routes
    const createdRoutes = await Route.create(
      routeDataStates.map(r => ({ ...r, adminId: admin._id }))
    );
    console.log(`✅ Seeded ${createdRoutes.length} new state routes`);

    const randomId = Math.floor(Math.random() * 100000);
    
    // Create generic drivers
    const dummyDrivers = Array.from({ length: 40 }).map((_, i) => ({
      name: `State_Driver_${randomId}_${i}`,
      email: `driver_state_${randomId}_${i}@intercity.com`,
      password: "Password123!",
      licenseNumber: `DL-ST-${randomId}-${i}`,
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
            busNumber: `ST-RTC-${randomId}-${i+1}S`,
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
                busNumber: `ST-RTC-${randomId}-${i+1}L`,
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
    console.log("✅ MULTI-STATE DATA SEEDED SUCCESSFULLY");
    process.exit(0);

  } catch (error) {
    console.error("Error seeding state data:", error);
    process.exit(1);
  }
};

seedStatesData();
