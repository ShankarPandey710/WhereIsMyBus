const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const Admin = require("./models/Admin");
const Route = require("./models/Route");

dotenv.config();

const seedEmpty = async () => {
  try {
    await connectDB();
    const admin = await Admin.findOne({});
    
    await Route.create({
      name: "Aligarh Jhansi Direct (No Buses Currently)",
      distanceKm: 300,
      estimatedTime: "6 hrs",
      adminId: admin._id,
      numberOfStops: 2,
      stops: [
        { stopName: "Aligarh", latitude: 27.8974, longitude: 78.0880, stopOrder: 1 },
        { stopName: "Jhansi", latitude: 25.4484, longitude: 78.5685, stopOrder: 2 }
      ]
    });
    console.log("Empty route seeded");
    process.exit();
  } catch(e) {
    console.error(e);
    process.exit(1);
  }
};
seedEmpty();
