import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.warn("MONGODB_URI is not set. Database-backed routes will fail until skyclass-backend/.env is configured.");
    return;
  }

  try {
    console.log("Connecting to MongoDB Atlas...");
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // Force IPv4
    });
    
    console.log("MongoDB Atlas connected");
    console.log(`Host: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name || "skyclass"}`);
  } catch (error) {
    console.error(`Connection error: ${error.message}`);
    console.log(`\nTroubleshooting:`);
    console.log(`   1. Check password in .env file`);
    console.log(`   2. Verify cluster is Active in MongoDB Atlas`);
    console.log(`   3. Check Network Access has 0.0.0.0/0`);
    console.log(`\nServer will continue but database features won't work`);
  }
};

export default connectDB;
