 const config = {
  env: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,

  jwtSecret: "YOUR_SECRET_KEY",

  mongoUri: "mongodb_uri"
};

export default config;