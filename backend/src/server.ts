import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import { AppDataSource, initializeDatabase } from "./config/index";
import {
  accountRoutes,
  authRoutes,
  categoryRoutes,
  subcategoryRoutes,
  transactionRoutes,
  userRoutes,
} from "./routes";
import "reflect-metadata";

dotenv.config();

const app = express();
const PORT =  3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.use(authRoutes);
app.use(userRoutes);
app.use(categoryRoutes);
app.use(subcategoryRoutes);
app.use(transactionRoutes);
app.use(accountRoutes);

// Initialize database and start server
initializeDatabase()
  .then(() => {
    app.listen(PORT, '0.0.0.0',() => {
      console.log(`Server is running on port ${PORT}`);
      console.log("Database connection established");
    });
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error);
  });
