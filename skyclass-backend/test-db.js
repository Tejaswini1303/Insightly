import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const testConnection = async () => {
  console.log("Testing MongoDB Atlas connection...");
  console.log("Connection string:", process.env.MONGODB_URI?.substring(0, 60) + "...");
  
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("✅ SUCCESS! Connected to MongoDB Atlas!");
    console.log("Host:", mongoose.connection.host);
    console.log("Database:", mongoose.connection.name);
    await mongoose.disconnect();
  } catch (error) {
    console.error("❌ FAILED:", error.message);
    console.log("\n💡 Troubleshooting:");
    console.log("1. Make sure cluster status is 'Active' (green icon)");
    console.log("2. Check Network Access has 0.0.0.0/0");
    console.log("3. Verify username/password is correct");
    console.log("4. Try disabling any VPN or proxy");
  }
};

testConnection();
