import mongoose from "mongoose";
import User from "./models/users.model.js";
import config from "../config/config.js";

mongoose.connect(config.mongoUri).then(async () => {
  const existing = await User.findOne(
    { 
        email: "admin@example.com" 
    });

  if (existing) { 
    console.log("Admin exists"); process.exit(0); 
}
  
  const admin = new User({
    name: "Admin",
    email: "admin@example.com",
    password: "admin123",
  });

  admin.role = "admin";
  await admin.save();
  console.log("Admin created: admin@example.com / admin123");
  process.exit(0);
  
}); 