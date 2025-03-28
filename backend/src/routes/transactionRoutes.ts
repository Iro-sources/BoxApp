import express from "express";
import { transactionController } from "../controllers";
import { authenticateToken } from "../middelwares";

const router = express.Router();

// Transaction routes (all require authentication)
router.use(authenticateToken);

router.get("/api/transactions", transactionController.getUserTransactions);
router.get("/api/transactions/:id", transactionController.getTransactionById);
router.post("/api/transactions", transactionController.createTransaction);
router.put("/api/transactions/:id", transactionController.updateTransaction);
router.delete("/api/transactions/:id", transactionController.deleteTransaction);

// Admin route to get all transactions
router.get("/api/admin/transactions", transactionController.getAllTransactions);

export default router;
