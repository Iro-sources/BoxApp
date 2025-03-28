import { DataSource } from "typeorm";
import dotenv from "dotenv";
import path from "path";

dotenv.config();

export const AppDataSource = new DataSource({
  type: "mysql",
  host: process.env.DB_HOST,
  port: 3306,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  synchronize: true, // set to false in production
  logging: process.env.NODE_ENV !== "production",
  entities: [path.join(__dirname, "../entities/**/*.entity.{js,ts}")],
  migrations: [path.join(__dirname, "../migrations/**/*.{js,ts}")],
  subscribers: [path.join(__dirname, "../subscribers/**/*.{js,ts}")],
});

export const initializeDatabase = async () => {
  try {
    await AppDataSource.initialize();
    console.log("Database connection has been established successfully.");
    return AppDataSource;
  } catch (error) {
    console.error("Unable to connect to the database:", error);
    throw error;
  }
};
