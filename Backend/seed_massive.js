const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Driver = require("./models/Driver");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const routeData = [
  // NORTH INDIA
  {
    name: "Delhi to Jaipur Superfast Express",
    numberOfStops: 4,
    stops: [
      { stopName: "Delhi ISBT Kashmere Gate", latitude: 28.6654, longitude: 77.2290, stopOrder: 1 },
      { stopName: "Gurugram IFFCO Chowk", latitude: 28.4720, longitude: 77.0724, stopOrder: 2 },
      { stopName: "Dharuhera", latitude: 28.2055, longitude: 76.7865, stopOrder: 3 },
      { stopName: "Jaipur Sindhi Camp", latitude: 26.9239, longitude: 75.8267, stopOrder: 4 }
    ],
    distanceKm: 280,
    estimatedTime: "5 hrs 30 mins"
  },
  {
    name: "Delhi to Agra Yamuna Expressway",
    numberOfStops: 4,
    stops: [
      { stopName: "Delhi Sarai Kale Khan", latitude: 28.5872, longitude: 77.2618, stopOrder: 1 },
      { stopName: "Noida Sector 37", latitude: 28.5678, longitude: 77.3400, stopOrder: 2 },
      { stopName: "Mathura", latitude: 27.4924, longitude: 77.6737, stopOrder: 3 },
      { stopName: "Agra ISBT", latitude: 27.1767, longitude: 78.0081, stopOrder: 4 }
    ],
    distanceKm: 230,
    estimatedTime: "4 hrs 00 mins"
  },
  {
    name: "Delhi to Dehradun Premium Volvo",
    numberOfStops: 5,
    stops: [
      { stopName: "Delhi ISBT Kashmere Gate", latitude: 28.6654, longitude: 77.2290, stopOrder: 1 },
      { stopName: "Meerut Bhainsali", latitude: 28.9845, longitude: 77.7064, stopOrder: 2 },
      { stopName: "Muzaffarnagar", latitude: 29.4715, longitude: 77.7010, stopOrder: 3 },
      { stopName: "Roorkee", latitude: 29.8543, longitude: 77.8880, stopOrder: 4 },
      { stopName: "Dehradun ISBT", latitude: 30.3165, longitude: 78.0322, stopOrder: 5 }
    ],
    distanceKm: 260,
    estimatedTime: "5 hrs 45 mins"
  },
  {
    name: "Jaipur to Jodhpur Desert Ranger",
    numberOfStops: 4,
    stops: [
      { stopName: "Jaipur Sindhi Camp", latitude: 26.9239, longitude: 75.8267, stopOrder: 1 },
      { stopName: "Ajmer Bus Stand", latitude: 26.4499, longitude: 74.6399, stopOrder: 2 },
      { stopName: "Beawar", latitude: 26.1013, longitude: 74.3184, stopOrder: 3 },
      { stopName: "Jodhpur Paota", latitude: 26.2389, longitude: 73.0243, stopOrder: 4 }
    ],
    distanceKm: 340,
    estimatedTime: "6 hrs 15 mins"
  },

  // WEST INDIA
  {
    name: "Mumbai to Goa Premium Sleeper",
    numberOfStops: 6,
    stops: [
      { stopName: "Mumbai Borivali", latitude: 19.2300, longitude: 72.8600, stopOrder: 1 },
      { stopName: "Mumbai Dadar", latitude: 19.0178, longitude: 72.8478, stopOrder: 2 },
      { stopName: "Pune Wakad", latitude: 18.5987, longitude: 73.7688, stopOrder: 3 },
      { stopName: "Satara", latitude: 17.6805, longitude: 73.9966, stopOrder: 4 },
      { stopName: "Kolhapur CBS", latitude: 16.7050, longitude: 74.2433, stopOrder: 5 },
      { stopName: "Panaji KTC Bus Stand", latitude: 15.4909, longitude: 73.8278, stopOrder: 6 }
    ],
    distanceKm: 590,
    estimatedTime: "11 hrs 30 mins"
  },
  {
    name: "Ahmedabad to Mumbai Shatabdi Bus",
    numberOfStops: 4,
    stops: [
      { stopName: "Ahmedabad Geeta Mandir", latitude: 23.0135, longitude: 72.5901, stopOrder: 1 },
      { stopName: "Vadodara Central", latitude: 22.3072, longitude: 73.1812, stopOrder: 2 },
      { stopName: "Surat Central", latitude: 21.1702, longitude: 72.8311, stopOrder: 3 },
      { stopName: "Mumbai Borivali", latitude: 19.2300, longitude: 72.8600, stopOrder: 4 }
    ],
    distanceKm: 520,
    estimatedTime: "9 hrs 00 mins"
  },
  {
    name: "Pune to Nagpur Vidarbha Express",
    numberOfStops: 5,
    stops: [
      { stopName: "Pune Swargate", latitude: 18.5018, longitude: 73.8636, stopOrder: 1 },
      { stopName: "Ahmednagar", latitude: 19.0952, longitude: 74.7496, stopOrder: 2 },
      { stopName: "Aurangabad CIDCO", latitude: 19.8762, longitude: 75.3433, stopOrder: 3 },
      { stopName: "Amravati", latitude: 20.9320, longitude: 77.7523, stopOrder: 4 },
      { stopName: "Nagpur Ganeshpeth", latitude: 21.1458, longitude: 79.0882, stopOrder: 5 }
    ],
    distanceKm: 710,
    estimatedTime: "14 hrs 00 mins"
  },

  // SOUTH INDIA
  {
    name: "Bangalore to Hyderabad Royal Cruiser",
    numberOfStops: 5,
    stops: [
      { stopName: "Bangalore Majestic", latitude: 12.9772, longitude: 77.5683, stopOrder: 1 },
      { stopName: "Bangalore Hebbal", latitude: 13.0350, longitude: 77.5970, stopOrder: 2 },
      { stopName: "Anantapur", latitude: 14.6819, longitude: 77.6006, stopOrder: 3 },
      { stopName: "Kurnool", latitude: 15.8281, longitude: 78.0373, stopOrder: 4 },
      { stopName: "Hyderabad MGBS (Imlibun)", latitude: 17.3789, longitude: 78.4815, stopOrder: 5 }
    ],
    distanceKm: 570,
    estimatedTime: "10 hrs 30 mins"
  },
  {
    name: "Chennai to Madurai Pandiyan Travels",
    numberOfStops: 4,
    stops: [
      { stopName: "Chennai CMBT (Koyambedu)", latitude: 13.0673, longitude: 80.2033, stopOrder: 1 },
      { stopName: "Villupuram", latitude: 11.9401, longitude: 79.4861, stopOrder: 2 },
      { stopName: "Tiruchirappalli Central", latitude: 10.7905, longitude: 78.7047, stopOrder: 3 },
      { stopName: "Madurai Mattuthavani", latitude: 9.9252, longitude: 78.1198, stopOrder: 4 }
    ],
    distanceKm: 460,
    estimatedTime: "8 hrs 00 mins"
  },
  {
    name: "Bangalore to Kochi KSRTC Airvata",
    numberOfStops: 5,
    stops: [
      { stopName: "Bangalore Shantinagar", latitude: 12.9569, longitude: 77.5901, stopOrder: 1 },
      { stopName: "Mysore KSRTC", latitude: 12.3150, longitude: 76.6525, stopOrder: 2 },
      { stopName: "Kozhikode KSRTC", latitude: 11.2588, longitude: 75.7804, stopOrder: 3 },
      { stopName: "Thrissur KSRTC", latitude: 10.5276, longitude: 76.2144, stopOrder: 4 },
      { stopName: "Kochi Vyttila Hub", latitude: 9.9654, longitude: 76.3155, stopOrder: 5 }
    ],
    distanceKm: 550,
    estimatedTime: "12 hrs 00 mins"
  },
  {
    name: "Hyderabad to Visakhapatnam Godavari",
    numberOfStops: 4,
    stops: [
      { stopName: "Hyderabad JBS", latitude: 17.4435, longitude: 78.4984, stopOrder: 1 },
      { stopName: "Vijayawada PNBS", latitude: 16.5050, longitude: 80.6276, stopOrder: 2 },
      { stopName: "Rajahmundry", latitude: 17.0005, longitude: 81.8040, stopOrder: 3 },
      { stopName: "Visakhapatnam Dwaraka", latitude: 17.7294, longitude: 83.3086, stopOrder: 4 }
    ],
    distanceKm: 620,
    estimatedTime: "12 hrs 30 mins"
  },
  {
    name: "Kochi to Thiruvananthapuram Express",
    numberOfStops: 3,
    stops: [
      { stopName: "Kochi Vyttila Hub", latitude: 9.9654, longitude: 76.3155, stopOrder: 1 },
      { stopName: "Kollam", latitude: 8.8932, longitude: 76.6141, stopOrder: 2 },
      { stopName: "Thiruvananthapuram Thampanoor", latitude: 8.4875, longitude: 76.9525, stopOrder: 3 }
    ],
    distanceKm: 200,
    estimatedTime: "4 hrs 30 mins"
  },

  // EAST & CENTRAL INDIA
  {
    name: "Kolkata to Patna Purvanchal",
    numberOfStops: 5,
    stops: [
      { stopName: "Kolkata Esplanade", latitude: 22.5645, longitude: 88.3433, stopOrder: 1 },
      { stopName: "Asansol", latitude: 23.6739, longitude: 86.9524, stopOrder: 2 },
      { stopName: "Bokaro", latitude: 23.6693, longitude: 86.1511, stopOrder: 3 },
      { stopName: "Gaya", latitude: 24.7955, longitude: 85.0002, stopOrder: 4 },
      { stopName: "Patna Gandhi Maidan", latitude: 25.6186, longitude: 85.1412, stopOrder: 5 }
    ],
    distanceKm: 580,
    estimatedTime: "11 hrs 45 mins"
  },
  {
    name: "Bhopal to Indore Intercity",
    numberOfStops: 3,
    stops: [
      { stopName: "Bhopal ISBT", latitude: 23.2325, longitude: 77.4418, stopOrder: 1 },
      { stopName: "Dewas", latitude: 22.9676, longitude: 76.0534, stopOrder: 2 },
      { stopName: "Indore Sarwate", latitude: 22.7196, longitude: 75.8577, stopOrder: 3 }
    ],
    distanceKm: 195,
    estimatedTime: "3 hrs 30 mins"
  },
  {
    name: "Indore to Ahmedabad Western Commuter",
    numberOfStops: 4,
    stops: [
      { stopName: "Indore AICTSL", latitude: 22.7196, longitude: 75.8577, stopOrder: 1 },
      { stopName: "Ujjain Nanakheda", latitude: 23.1765, longitude: 75.7885, stopOrder: 2 },
      { stopName: "Dahod", latitude: 22.8315, longitude: 74.2560, stopOrder: 3 },
      { stopName: "Ahmedabad Geeta Mandir", latitude: 23.0135, longitude: 72.5901, stopOrder: 4 }
    ],
    distanceKm: 390,
    estimatedTime: "8 hrs 00 mins"
  },
  {
    name: "Lucknow to Kanpur UP Roadways",
    numberOfStops: 2,
    stops: [
      { stopName: "Lucknow Alambagh", latitude: 26.8155, longitude: 80.8986, stopOrder: 1 },
      { stopName: "Kanpur Jhakarkati", latitude: 26.4499, longitude: 80.3319, stopOrder: 2 }
    ],
    distanceKm: 90,
    estimatedTime: "2 hrs 00 mins"
  },
  {
    name: "Lucknow to Varanasi Kashi Vishwanath Route",
    numberOfStops: 4,
    stops: [
      { stopName: "Lucknow Kaiserbagh", latitude: 26.8467, longitude: 80.9462, stopOrder: 1 },
      { stopName: "Rae Bareli", latitude: 26.2306, longitude: 81.2403, stopOrder: 2 },
      { stopName: "Allahabad Civil Lines", latitude: 25.4484, longitude: 81.8334, stopOrder: 3 },
      { stopName: "Varanasi Cantt", latitude: 25.3340, longitude: 82.9818, stopOrder: 4 }
    ],
    distanceKm: 320,
    estimatedTime: "6 hrs 45 mins"
  },
  {
    name: "Guwahati to Shillong Meghalaya Tours",
    numberOfStops: 3,
    stops: [
      { stopName: "Guwahati ISBT", latitude: 26.1158, longitude: 91.7513, stopOrder: 1 },
      { stopName: "Nongpoh", latitude: 25.9009, longitude: 91.8804, stopOrder: 2 },
      { stopName: "Shillong Polo Grounds", latitude: 25.5788, longitude: 91.8906, stopOrder: 3 }
    ],
    distanceKm: 100,
    estimatedTime: "3 hrs 00 mins"
  },
  {
    name: "Raipur to Bilaspur CG Intercity",
    numberOfStops: 2,
    stops: [
      { stopName: "Raipur Pandri", latitude: 21.2514, longitude: 81.6296, stopOrder: 1 },
      { stopName: "Bilaspur ISBT", latitude: 22.0797, longitude: 82.1398, stopOrder: 2 }
    ],
    distanceKm: 120,
    estimatedTime: "2 hrs 30 mins"
  },
  {
    name: "Bhubaneswar to Puri Kalinga Express",
    numberOfStops: 2,
    stops: [
      { stopName: "Bhubaneswar Baramunda", latitude: 20.2743, longitude: 85.7983, stopOrder: 1 },
      { stopName: "Puri Bus Stand", latitude: 19.8135, longitude: 85.8315, stopOrder: 2 }
    ],
    distanceKm: 60,
    estimatedTime: "1 hr 30 mins"
  }
];

const seedMassiveData = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for Massive Inter-City Seeding");

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log("No admins found, please run seed.js first");
      process.exit(1);
    }
    const admin = admins[0];

    // Seed Routes
    const createdRoutes = await Route.create(
      routeData.map(r => ({ ...r, adminId: admin._id }))
    );
    console.log(`✅ Seeded ${createdRoutes.length} mass routes`);

    const randomId = Math.floor(Math.random() * 100000);
    // Create 50 generic drivers
    const dummyDrivers = Array.from({ length: 50 }).map((_, i) => ({
      name: `Driver_${randomId}_${i}`,
      email: `driver_mass_${randomId}_${i}@intercity.com`,
      password: "Password123!",
      licenseNumber: `DL-MASS-${randomId}-${i}`,
      phone: `+91-80${randomId.toString().padStart(5, '0')}${(i % 100).toString().padStart(3, '0')}`.substring(0, 14),
      experience: Math.floor(Math.random() * 10) + 2,
      adminId: admin._id,
      isActive: true
    }));
    const drivers = await Driver.create(dummyDrivers);

    // Create 40 buses (2 per route)
    const buses = [];
    let driverIndex = 0;

    for (let i = 0; i < createdRoutes.length; i++) {
        const route = createdRoutes[i];

        // 1st Bus: Offline/Scheduled
        const bus1 = await Bus.create({
            busNumber: `IN-MS-${randomId}-${i+1}A`,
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
                busNumber: `IN-MS-${randomId}-${i+1}B`,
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

    console.log(`✅ Seeded ${buses.length} mass buses and 30 drivers`);
    console.log("✅ ALL MASSIVE DATA SEEDED SUCCESSFULLY");
    process.exit(0);

  } catch (error) {
    console.error("Error seeding massive data:", error);
    process.exit(1);
  }
};

seedMassiveData();
