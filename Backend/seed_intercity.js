const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Driver = require("./models/Driver");
const Bus = require("./models/Bus");
const Route = require("./models/Route");

dotenv.config();

const seedIntercityRoutes = async () => {
  try {
    await connectDB();
    console.log("Connected to MongoDB for Intercity seeding");

    const admins = await Admin.find({});
    if (admins.length === 0) {
      console.log("No admins found, please run seed.js first");
      process.exit(1);
    }
    const admin = admins[0];

    // Intercity Routes
    const intercityRoutes = await Route.create([
      {
        name: "Mumbai to Pune Expressway",
        adminId: admin._id,
        numberOfStops: 4,
        stops: [
          { stopName: "Mumbai Borivali", latitude: 19.2300, longitude: 72.8600, stopOrder: 1 },
          { stopName: "Mumbai Dadar", latitude: 19.0178, longitude: 72.8478, stopOrder: 2 },
          { stopName: "Navi Mumbai Vashi", latitude: 19.0759, longitude: 72.9982, stopOrder: 3 },
          { stopName: "Pune Swargate", latitude: 18.5018, longitude: 73.8636, stopOrder: 4 }
        ],
        distanceKm: 160,
        estimatedTime: "4 hrs 00 mins"
      },
      {
        name: "Delhi to Chandigarh Highway",
        adminId: admin._id,
        numberOfStops: 4,
        stops: [
          { stopName: "Delhi ISBT Kashmere Gate", latitude: 28.6654, longitude: 77.2290, stopOrder: 1 },
          { stopName: "Panipat", latitude: 29.3909, longitude: 76.9635, stopOrder: 2 },
          { stopName: "Ambala Cantt", latitude: 30.3340, longitude: 76.8400, stopOrder: 3 },
          { stopName: "Chandigarh ISBT 43", latitude: 30.7220, longitude: 76.7483, stopOrder: 4 }
        ],
        distanceKm: 250,
        estimatedTime: "4 hrs 45 mins"
      },
      {
        name: "Bangalore to Mysore SH17",
        adminId: admin._id,
        numberOfStops: 4,
        stops: [
          { stopName: "Bangalore Majestic", latitude: 12.9772, longitude: 77.5683, stopOrder: 1 },
          { stopName: "Bangalore Satellite", latitude: 12.9463, longitude: 77.5366, stopOrder: 2 },
          { stopName: "Mandya", latitude: 12.5205, longitude: 76.8920, stopOrder: 3 },
          { stopName: "Mysore KSRTC", latitude: 12.3150, longitude: 76.6525, stopOrder: 4 }
        ],
        distanceKm: 145,
        estimatedTime: "3 hrs 15 mins"
      },
      {
        name: "Chennai to Bangalore Express",
        adminId: admin._id,
        numberOfStops: 4,
        stops: [
          { stopName: "Chennai CMBT (Koyambedu)", latitude: 13.0673, longitude: 80.2033, stopOrder: 1 },
          { stopName: "Vellore", latitude: 12.9165, longitude: 79.1325, stopOrder: 2 },
          { stopName: "Hosur", latitude: 12.7409, longitude: 77.8253, stopOrder: 3 },
          { stopName: "Bangalore Majestic", latitude: 12.9772, longitude: 77.5683, stopOrder: 4 }
        ],
        distanceKm: 345,
        estimatedTime: "6 hrs 30 mins"
      },
      {
        name: "Hyderabad to Vijayawada Express",
        adminId: admin._id,
        numberOfStops: 4,
        stops: [
          { stopName: "Hyderabad MGBS (Imlibun)", latitude: 17.3789, longitude: 78.4815, stopOrder: 1 },
          { stopName: "Suryapet", latitude: 17.1439, longitude: 79.6234, stopOrder: 2 },
          { stopName: "Nandigama", latitude: 16.7695, longitude: 80.2982, stopOrder: 3 },
          { stopName: "Vijayawada PNBS", latitude: 16.5050, longitude: 80.6276, stopOrder: 4 }
        ],
        distanceKm: 275,
        estimatedTime: "5 hrs 15 mins"
      },
      {
        name: "Ahmedabad to Surat Superfast",
        adminId: admin._id,
        numberOfStops: 3,
        stops: [
          { stopName: "Ahmedabad Geeta Mandir", latitude: 23.0135, longitude: 72.5901, stopOrder: 1 },
          { stopName: "Vadodara Central", latitude: 22.3072, longitude: 73.1812, stopOrder: 2 },
          { stopName: "Surat Central", latitude: 21.1702, longitude: 72.8311, stopOrder: 3 }
        ],
        distanceKm: 265,
        estimatedTime: "4 hrs 50 mins"
      },
      {
         name: "Kolkata to Siliguri Overnight",
         adminId: admin._id,
         numberOfStops: 4,
         stops: [
           { stopName: "Kolkata Esplanade", latitude: 22.5645, longitude: 88.3433, stopOrder: 1 },
           { stopName: "Kolkata Karunamoyee", latitude: 22.5833, longitude: 88.4230, stopOrder: 2 },
           { stopName: "Malda", latitude: 25.0108, longitude: 88.1411, stopOrder: 3 },
           { stopName: "Siliguri Tenzing Norgay", latitude: 26.7271, longitude: 88.4313, stopOrder: 4 }
         ],
         distanceKm: 580,
         estimatedTime: "12 hrs 30 mins"
      },
      {
         name: "Patna to Ranchi Highway",
         adminId: admin._id,
         numberOfStops: 4,
         stops: [
           { stopName: "Patna Gandhi Maidan", latitude: 25.6186, longitude: 85.1412, stopOrder: 1 },
           { stopName: "Gaya", latitude: 24.7955, longitude: 85.0002, stopOrder: 2 },
           { stopName: "Hazaribagh", latitude: 23.9925, longitude: 85.3637, stopOrder: 3 },
           { stopName: "Ranchi Khadgarha", latitude: 23.3640, longitude: 85.3340, stopOrder: 4 }
         ],
         distanceKm: 330,
         estimatedTime: "8 hrs 00 mins"
      }
    ]);
    
    // Assign generic drivers
    const drivers = await Driver.create([
      { name: "John Doe", email: "john@intercity.com", password: "Password123!", licenseNumber: "IC-101", phone: "+91-9000000001", experience: 10, adminId: admin._id, isActive: true },
      { name: "Jane Smith", email: "jane@intercity.com", password: "Password123!", licenseNumber: "IC-102", phone: "+91-9000000002", experience: 8, adminId: admin._id, isActive: true },
      { name: "Bob Johnson", email: "bob@intercity.com", password: "Password123!", licenseNumber: "IC-103", phone: "+91-9000000003", experience: 12, adminId: admin._id, isActive: true },
      { name: "Alice Brown", email: "alice@intercity.com", password: "Password123!", licenseNumber: "IC-104", phone: "+91-9000000004", experience: 6, adminId: admin._id, isActive: true },
      { name: "Charlie Davis", email: "charlie@intercity.com", password: "Password123!", licenseNumber: "IC-105", phone: "+91-9000000005", experience: 9, adminId: admin._id, isActive: true },
      { name: "Eve White", email: "eve@intercity.com", password: "Password123!", licenseNumber: "IC-106", phone: "+91-9000000006", experience: 7, adminId: admin._id, isActive: true },
      { name: "Frank Black", email: "frank@intercity.com", password: "Password123!", licenseNumber: "IC-107", phone: "+91-9000000007", experience: 11, adminId: admin._id, isActive: true },
      { name: "George King", email: "george@intercity.com", password: "Password123!", licenseNumber: "IC-108", phone: "+91-9000000008", experience: 5, adminId: admin._id, isActive: true }
    ]);

    // Assign buses
    const buses = [];
    for(let i = 0; i < intercityRoutes.length; i++) {
       const bus1 = await Bus.create({
         busNumber: `IN-DB-0${i+1}A`,
         capacity: 40,
         adminId: admin._id,
         route: intercityRoutes[i]._id,
         driver: drivers[i]._id,
         status: "offline",
         tripStatus: "not-started",
         scheduledDepartureTime: new Date(Date.now() + (i+1) * 60 * 60 * 1000)
       });
       drivers[i].assignedBus = bus1._id;
       await drivers[i].save();
       buses.push(bus1);
       
       // Add a second bus for each route active and running
       const bus2 = await Bus.create({
         busNumber: `IN-DB-0${i+1}B`,
         capacity: 45,
         adminId: admin._id,
         route: intercityRoutes[i]._id,
         // We won't assign a dedicated driver just to keep it simple, or we can share driver ID for mock
         driver: drivers[i]._id,
         status: "ongoing",
         tripStatus: "in-progress",
         currentLocation: {
            lat: intercityRoutes[i].stops[0].latitude + 0.05,
            lng: intercityRoutes[i].stops[0].longitude + 0.05
         },
         speed: 55,
         passengers: 30,
         scheduledDepartureTime: new Date(Date.now() - 2 * 60 * 60 * 1000)
       });
       buses.push(bus2);
    }
    
    console.log(`✅ Seeded ${intercityRoutes.length} intercity routes with ${buses.length} buses and drivers`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding intercity data:", error);
    process.exit(1);
  }
};

seedIntercityRoutes();
