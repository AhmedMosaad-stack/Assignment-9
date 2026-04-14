import dotenv from "dotenv";
dotenv.config({ path: [`.${process.env.NODE_ENV}.env`, ".env"] });

const envConfig = {
  PORT: process.env.PORT || 3000,
  NODE_ENV: process.env.NODE_ENV ?? "dev",
  database: {
    MONGO_URL: process.env.MONGO_URL || "mongodb://localhost:27017",
  },
  encryption: {
    ENC_KEY: process.env.ENC_KEY,
    IV_LENGTH: process.env.IV_LENGTH,
  },
  jwt: {
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY,
    JWT_EXPIRATION: process.env.JWT_EXPIRATION,
  },
};

export default envConfig;
