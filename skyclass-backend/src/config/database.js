import mongoose from "mongoose";

const connectDB = async () => {
  try {
    console.log("📡 Connecting to MongoDB Atlas...");
    
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
      family: 4, // Force IPv4
    });
    
    console.log(`✅ MongoDB Atlas Connected!`);
    console.log(`📡 Host: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name || "skyclass"}`);
  } catch (error) {
    console.error(`❌ Connection Error: ${error.message}`);
    console.log(`\n💡 Troubleshooting:`);
    console.log(`   1. Check password in .env file`);
    console.log(`   2. Verify cluster is Active in MongoDB Atlas`);
    console.log(`   3. Check Network Access has 0.0.0.0/0`);
    console.log(`\n⚠️ Server will continue but database features won't work`);
    // Don't exit - let server run for API testing
  }
};

export default connectDB;