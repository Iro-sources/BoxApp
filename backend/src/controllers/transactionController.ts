import { Request, Response } from "express";
import {
  CreateTransactionDto,
  transactionService,
} from "../services/transactionService";

export const transactionController = {
  /**
   * Get all transactions
   */
  getAllTransactions: async (req: Request, res: Response): Promise<void> => {
    try {
      const transactions = await transactionService.getAllTransactions();
      res.json(transactions);
    } catch (error) {
      console.error("Error retrieving transactions:", error);
      res.status(500).json({ message: "Error retrieving transactions", error });
    }
  },

  /**
   * Get user's transactions
   */
  getUserTransactions: async (req: Request, res: Response): Promise<void> => {
    try {
      const userId = (req as any).user.userId;
      const transactions = await transactionService.getTransactionsByUserId(
        userId
      );
      res.json(transactions);
    } catch (error) {
      console.error("Error retrieving transactions:", error);
      res.status(500).json({ message: "Error retrieving transactions", error });
    }
  },

  /**
   * Get a transaction by ID
   */
  getTransactionById: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const transaction = await transactionService.getTransactionById(id);

      if (!transaction) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }

      // Check if the transaction belongs to the requesting user
      if (transaction.user_id !== (req as any).user.userId) {
        res
          .status(403)
          .json({ message: "Not authorized to view this transaction" });
        return;
      }

      res.json(transaction);
    } catch (error) {
      console.error("Error retrieving transaction:", error);
      res.status(500).json({ message: "Error retrieving transaction", error });
    }
  },

  /**
   * Create a new transaction
   */
  createTransaction: async (req: Request, res: Response): Promise<void> => {
    try {
      const transactionData: CreateTransactionDto = {
        ...req.body,
        user_id: (req as any).user.userId,
      };
      const transaction = await transactionService.createTransaction(
        transactionData
      );
      res.status(201).json(transaction);
    } catch (error) {
      console.error("Error creating transaction:", error);
      res.status(500).json({ message: "Error creating transaction", error });
    }
  },

  /**
   * Update a transaction
   */
  updateTransaction: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const existingTransaction = await transactionService.getTransactionById(
        id
      );

      if (!existingTransaction) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }

      // Check if the transaction belongs to the requesting user
      if (existingTransaction.user_id !== (req as any).user.userId) {
        res
          .status(403)
          .json({ message: "Not authorized to update this transaction" });
        return;
      }

      const transactionData: Partial<CreateTransactionDto> = req.body;
      const transaction = await transactionService.updateTransaction(
        id,
        transactionData
      );
      res.json(transaction);
    } catch (error) {
      console.error("Error updating transaction:", error);
      res.status(500).json({ message: "Error updating transaction", error });
    }
  },

  /**
   * Delete a transaction
   */
  deleteTransaction: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const existingTransaction = await transactionService.getTransactionById(
        id
      );

      if (!existingTransaction) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }

      // Check if the transaction belongs to the requesting user
      if (existingTransaction.user_id !== (req as any).user.userId) {
        res
          .status(403)
          .json({ message: "Not authorized to delete this transaction" });
        return;
      }

      const deleted = await transactionService.deleteTransaction(id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting transaction:", error);
      res.status(500).json({ message: "Error deleting transaction", error });
    }
  },
};
