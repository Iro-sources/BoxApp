import { transactionRepo } from "../entities";
import { Transaction } from "../entities/transaction.entity";

export interface CreateTransactionDto {
  user_id: number;
  subcategory_id: number;
  amount: number;
  transaction_date: Date;
  note?: string;
}

export const transactionService = {
  /**
   * Get all transactions
   */
  getAllTransactions: async (): Promise<Transaction[]> => {
    return transactionRepo.find({
      relations: ["user", "subcategory", "subcategory.category"],
    });
  },

  /**
   * Get transactions by user ID
   */
  getTransactionsByUserId: async (userId: number): Promise<Transaction[]> => {
    return transactionRepo.find({
      where: { user_id: userId },
      relations: ["user", "subcategory", "subcategory.category"],
    });
  },

  /**
   * Get a transaction by ID
   */
  getTransactionById: async (id: number): Promise<Transaction | null> => {
    return transactionRepo.findOne({
      where: { id },
      relations: ["user", "subcategory", "subcategory.category"],
    });
  },

  /**
   * Create a new transaction
   */
  createTransaction: async (
    data: CreateTransactionDto
  ): Promise<Transaction> => {
    const transaction = transactionRepo.create(data);
    return transactionRepo.save(transaction);
  },

  /**
   * Update a transaction
   */
  updateTransaction: async (
    id: number,
    data: Partial<CreateTransactionDto>
  ): Promise<Transaction | null> => {
    const transaction = await transactionRepo.findOne({ where: { id } });
    if (!transaction) return null;

    transactionRepo.merge(transaction, data);
    return transactionRepo.save(transaction);
  },

  /**
   * Delete a transaction
   */
  deleteTransaction: async (id: number): Promise<boolean> => {
    const result = await transactionRepo.delete(id);
    return result.affected ? result.affected > 0 : false;
  },
};
