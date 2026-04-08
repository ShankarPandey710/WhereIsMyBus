const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Driver = require("./models/Driver");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const routeDataExtra = [
  // MAHARASHTRA
  {
    name: "Mumbai Pune Superfast Express",
    numberOfStops: 4,
    stops: [
      { stopName: "Mumbai Borivali", latitude: 19.2300, longitude: 72.8600, stopOrder: 1 },
      { stopName: "Mumbai Dadar", latitude: 19.0178, longitude: 72.8478, stopOrder: 2 },
      { stopName: "Navi Mumbai Vashi", latitude: 19.0759, longitude: 72.9982, stopOrder: 3 },
      { stopName: "Pune Swargate", latitude: 18.5018, longitude: 73.8636, stopOrder: 4 }
    ],
    distanceKm: 160,
    estimatedTime: "3 hrs 30 mins"
  },
  {
    name: "Pune Nashik Commuter",
    numberOfStops: 3,
    stops: [
      { stopName: "Pune Shivajinagar", latitude: 18.5314, longitude: 73.8446, stopOrder: 1 },
      { stopName: "Narayangaon", latitude: 19.1171, longitude: 73.9740, stopOrder: 2 },
      { stopName: "Nashik CBS", latitude: 20.0059, longitude: 73.7900, stopOrder: 3 }
    ],
    distanceKm: 210,
    estimatedTime: "4 hrs 00 mins"
  },
  {
    name: "Nagpur Amravati Shuttle",
    numberOfStops: 2,
    stops: [
      { stopName: "Nagpur Ganeshpeth", latitude: 21.1458, longitude: 79.0882, stopOrder: 1 },
      { stopName: "Amravati", latitude: 20.9320, longitude: 77.7523, stopOrder: 2 }
    ],
    distanceKm: 155,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Pune Kolhapur Premium Line",
    numberOfStops: 3,
    stops: [
      { stopName: "Pune Swargate", latitude: 18.5018, longitude: 73.8636, stopOrder: 1 },
      { stopName: "Satara", latitude: 17.6805, longitude: 73.9966, stopOrder: 2 },
      { stopName: "Kolhapur CBS", latitude: 16.7050, longitude: 74.2433, stopOrder: 3 }
    ],
    distanceKm: 235,
    estimatedTime: "4 hrs 15 mins"
  },
  {
    name: "Navi Mumbai to Panvel Local",
    numberOfStops: 2,
    stops: [
      { stopName: "Navi Mumbai Vashi", latitude: 19.0759, longitude: 72.9982, stopOrder: 1 },
      { stopName: "Panvel", latitude: 18.9894, longitude: 73.1175, stopOrder: 2 }
    ],
    distanceKm: 20,
    estimatedTime: "45 mins"
  },

  // KARNATAKA
  {
    name: "Bangalore Mysore Intercity",
    numberOfStops: 3,
    stops: [
      { stopName: "Bangalore Satellite", latitude: 12.9463, longitude: 77.5366, stopOrder: 1 },
      { stopName: "Mandya", latitude: 12.5205, longitude: 76.8920, stopOrder: 2 },
      { stopName: "Mysore KSRTC", latitude: 12.3150, longitude: 76.6525, stopOrder: 3 }
    ],
    distanceKm: 145,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Silk Board Electronic City Non-Stop",
    numberOfStops: 2,
    stops: [
      { stopName: "Bangalore Silk Board", latitude: 12.9177, longitude: 77.6238, stopOrder: 1 },
      { stopName: "Electronic City", latitude: 12.8456, longitude: 77.6633, stopOrder: 2 }
    ],
    distanceKm: 9,
    estimatedTime: "25 mins"
  },
  {
    name: "KR Puram Whitefield Link",
    numberOfStops: 2,
    stops: [
      { stopName: "KR Puram", latitude: 13.0012, longitude: 77.6740, stopOrder: 1 },
      { stopName: "Whitefield", latitude: 12.9698, longitude: 77.7499, stopOrder: 2 }
    ],
    distanceKm: 14,
    estimatedTime: "35 mins"
  },
  {
    name: "Hubli Belagavi Express",
    numberOfStops: 2,
    stops: [
      { stopName: "Hubli Old Bus Stand", latitude: 15.3647, longitude: 75.1240, stopOrder: 1 },
      { stopName: "Belagavi Central", latitude: 15.8497, longitude: 74.4977, stopOrder: 2 }
    ],
    distanceKm: 105,
    estimatedTime: "2 hrs 15 mins"
  },
  {
    name: "Mangalore Udupi Coastal",
    numberOfStops: 2,
    stops: [
      { stopName: "Mangalore State Bank", latitude: 12.8617, longitude: 74.8383, stopOrder: 1 },
      { stopName: "Udupi", latitude: 13.3409, longitude: 74.7421, stopOrder: 2 }
    ],
    distanceKm: 55,
    estimatedTime: "1 hr 15 mins"
  },

  // TAMIL NADU
  {
    name: "Chennai Vellore Commuter",
    numberOfStops: 3,
    stops: [
      { stopName: "Chennai CMBT (Koyambedu)", latitude: 13.0673, longitude: 80.2033, stopOrder: 1 },
      { stopName: "Kanchipuram", latitude: 12.8342, longitude: 79.7036, stopOrder: 2 },
      { stopName: "Vellore New Bus Stand", latitude: 12.9165, longitude: 79.1325, stopOrder: 3 }
    ],
    distanceKm: 140,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Madurai Tirunelveli Fast",
    numberOfStops: 2,
    stops: [
      { stopName: "Madurai Mattuthavani", latitude: 9.9252, longitude: 78.1198, stopOrder: 1 },
      { stopName: "Tirunelveli Junction", latitude: 8.7273, longitude: 77.7029, stopOrder: 2 }
    ],
    distanceKm: 160,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Salem Erode Express",
    numberOfStops: 2,
    stops: [
      { stopName: "Salem New Bus Stand", latitude: 11.6666, longitude: 78.1384, stopOrder: 1 },
      { stopName: "Erode Central", latitude: 11.3323, longitude: 77.7292, stopOrder: 2 }
    ],
    distanceKm: 65,
    estimatedTime: "1 hr 15 mins"
  },
  {
    name: "Ooty Coimbatore Ghat Service",
    numberOfStops: 2,
    stops: [
      { stopName: "Ooty KSRTC", latitude: 11.4100, longitude: 76.6950, stopOrder: 1 },
      { stopName: "Coimbatore Gandhipuram", latitude: 11.0180, longitude: 76.9698, stopOrder: 2 }
    ],
    distanceKm: 85,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Tiruchirappalli Madurai Link",
    numberOfStops: 2,
    stops: [
      { stopName: "Tiruchirappalli Central", latitude: 10.7905, longitude: 78.7047, stopOrder: 1 },
      { stopName: "Madurai Aarapalayam", latitude: 9.9304, longitude: 78.1064, stopOrder: 2 }
    ],
    distanceKm: 135,
    estimatedTime: "2 hrs 45 mins"
  },

  // UTTAR PRADESH
  {
    name: "Kanpur Agra Direct",
    numberOfStops: 3,
    stops: [
      { stopName: "Kanpur Jhakarkati", latitude: 26.4499, longitude: 80.3319, stopOrder: 1 },
      { stopName: "Etawah", latitude: 26.7725, longitude: 79.0252, stopOrder: 2 },
      { stopName: "Agra ISBT", latitude: 27.1767, longitude: 78.0081, stopOrder: 3 }
    ],
    distanceKm: 280,
    estimatedTime: "5 hrs 30 mins"
  },
  {
    name: "Agra Mathura Devotional",
    numberOfStops: 2,
    stops: [
      { stopName: "Agra ISBT", latitude: 27.1767, longitude: 78.0081, stopOrder: 1 },
      { stopName: "Mathura ISBT", latitude: 27.4924, longitude: 77.6737, stopOrder: 2 }
    ],
    distanceKm: 55,
    estimatedTime: "1 hr 15 mins"
  },
  {
    name: "Varanasi Allahabad (Prayagraj)",
    numberOfStops: 2,
    stops: [
      { stopName: "Varanasi Cantt", latitude: 25.3340, longitude: 82.9818, stopOrder: 1 },
      { stopName: "Allahabad Civil Lines", latitude: 25.4484, longitude: 81.8334, stopOrder: 2 }
    ],
    distanceKm: 120,
    estimatedTime: "2 hrs 30 mins"
  },
  {
    name: "Meerut Muzaffarnagar North UP",
    numberOfStops: 2,
    stops: [
      { stopName: "Meerut Bhainsali", latitude: 28.9845, longitude: 77.7064, stopOrder: 1 },
      { stopName: "Muzaffarnagar", latitude: 29.4715, longitude: 77.7010, stopOrder: 2 }
    ],
    distanceKm: 60,
    estimatedTime: "1 hr 15 mins"
  },
  {
    name: "Bareilly Aligarh Commuter",
    numberOfStops: 2,
    stops: [
      { stopName: "Bareilly", latitude: 28.3670, longitude: 79.4304, stopOrder: 1 },
      { stopName: "Aligarh", latitude: 27.8974, longitude: 78.0880, stopOrder: 2 }
    ],
    distanceKm: 155,
    estimatedTime: "3 hrs 15 mins"
  },

  // KERALA
  {
    name: "Trivandrum Kollam Local",
    numberOfStops: 2,
    stops: [
      { stopName: "Thiruvananthapuram Thampanoor", latitude: 8.4875, longitude: 76.9525, stopOrder: 1 },
      { stopName: "Kollam KSRTC", latitude: 8.8932, longitude: 76.6141, stopOrder: 2 }
    ],
    distanceKm: 65,
    estimatedTime: "1 hr 45 mins"
  },
  {
    name: "Kollam Alappuzha Express",
    numberOfStops: 2,
    stops: [
      { stopName: "Kollam KSRTC", latitude: 8.8932, longitude: 76.6141, stopOrder: 1 },
      { stopName: "Alappuzha KSRTC", latitude: 9.4981, longitude: 76.3388, stopOrder: 2 }
    ],
    distanceKm: 85,
    estimatedTime: "2 hrs 15 mins"
  },
  {
    name: "Alappuzha Kochi Shuttle",
    numberOfStops: 2,
    stops: [
      { stopName: "Alappuzha KSRTC", latitude: 9.4981, longitude: 76.3388, stopOrder: 1 },
      { stopName: "Kochi Vyttila Hub", latitude: 9.9654, longitude: 76.3155, stopOrder: 2 }
    ],
    distanceKm: 55,
    estimatedTime: "1 hr 30 mins"
  },
  {
    name: "Thrissur Palakkad Gateway",
    numberOfStops: 2,
    stops: [
      { stopName: "Thrissur KSRTC", latitude: 10.5276, longitude: 76.2144, stopOrder: 1 },
      { stopName: "Palakkad KSRTC", latitude: 10.7867, longitude: 76.6548, stopOrder: 2 }
    ],
    distanceKm: 70,
    estimatedTime: "1 hr 45 mins"
  },
  {
    name: "Kottayam Ernakulam Service",
    numberOfStops: 2,
    stops: [
      { stopName: "Kottayam KSRTC", latitude: 9.5916, longitude: 76.5222, stopOrder: 1 },
      { stopName: "Ernakulam KSRTC", latitude: 9.9701, longitude: 76.2842, stopOrder: 2 }
    ],
    distanceKm: 65,
    estimatedTime: "1 hr 40 mins"
  },

  // GUJARAT
  {
    name: "Ahmedabad Gandhinagar Metro Route",
    numberOfStops: 2,
    stops: [
      { stopName: "Ahmedabad Geeta Mandir", latitude: 23.0135, longitude: 72.5901, stopOrder: 1 },
      { stopName: "Gandhinagar Bus Stand", latitude: 23.2156, longitude: 72.6369, stopOrder: 2 }
    ],
    distanceKm: 28,
    estimatedTime: "45 mins"
  },
  {
    name: "Vadodara Surat Fast",
    numberOfStops: 2,
    stops: [
      { stopName: "Vadodara Central", latitude: 22.3072, longitude: 73.1812, stopOrder: 1 },
      { stopName: "Surat Central", latitude: 21.1702, longitude: 72.8311, stopOrder: 2 }
    ],
    distanceKm: 153,
    estimatedTime: "2 hrs 45 mins"
  },
  {
    name: "Rajkot Jamnagar Premium",
    numberOfStops: 2,
    stops: [
      { stopName: "Rajkot Central", latitude: 22.3039, longitude: 70.8022, stopOrder: 1 },
      { stopName: "Jamnagar Old Bus Stand", latitude: 22.4687, longitude: 70.0769, stopOrder: 2 }
    ],
    distanceKm: 90,
    estimatedTime: "1 hr 45 mins"
  },
  {
    name: "Bhavnagar Rajkot Link",
    numberOfStops: 2,
    stops: [
      { stopName: "Bhavnagar Terminus", latitude: 21.7645, longitude: 72.1519, stopOrder: 1 },
      { stopName: "Rajkot Central", latitude: 22.3039, longitude: 70.8022, stopOrder: 2 }
    ],
    distanceKm: 175,
    estimatedTime: "3 hrs 30 mins"
  },
  {
    name: "Junagadh Rajkot Saurashtra Service",
    numberOfStops: 2,
    stops: [
      { stopName: "Junagadh", latitude: 21.5222, longitude: 70.4579, stopOrder: 1 },
      { stopName: "Rajkot Central", latitude: 22.3039, longitude: 70.8022, stopOrder: 2 }
    ],
    distanceKm: 105,
    estimatedTime: "2 hrs 00 mins"
  }
];

const seedExtraStatesData = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for High Density Routing");

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log("No admins found, please run seed.js first");
      process.exit(1);
    }
    const admin = admins[0];

    // Seed Routes
    const createdRoutes = await Route.create(
      routeDataExtra.map(r => ({ ...r, adminId: admin._id }))
    );
    console.log(`✅ Seeded ${createdRoutes.length} mass density extra routes`);

    const randomId = Math.floor(Math.random() * 100000);
    
    // Create generic drivers
    const dummyDrivers = Array.from({ length: 60 }).map((_, i) => ({
      name: `Ex_Driver_${randomId}_${i}`,
      email: `driver_ex_${randomId}_${i}@intercity.com`,
      password: "Password123!",
      licenseNumber: `DL-EX-${randomId}-${i}`,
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
            busNumber: `RST-DENS-${randomId}-${i+1}S`,
            capacity: 55,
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
                busNumber: `RST-DENS-${randomId}-${i+1}L`,
                capacity: 55,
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
                passengers: 20 + Math.floor(Math.random() * 30),
                scheduledDepartureTime: new Date(Date.now() - 2 * 3600000)
            });
            drivers[driverIndex].assignedBus = bus2._id;
            await drivers[driverIndex].save();
            buses.push(bus2);
            driverIndex++;
        }
    }

    console.log(`✅ Seeded ${buses.length} state buses and ${drivers.length} drivers`);
    console.log("✅ HIGH DENSITY STATES DATA SEEDED SUCCESSFULLY");
    process.exit(0);

  } catch (error) {
    console.error("Error seeding High Density state data:", error);
    process.exit(1);
  }
};

seedExtraStatesData();
