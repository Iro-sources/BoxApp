import { accountRepo, subcategoryRepo, transactionRepo, userRepo } from "../entities";
import { Transaction } from "../entities/transaction.entity";

export interface CreateTransactionDto {
  user_id: number;
  account_id: number;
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
   * Create a new transaction and adjust the account balance accordingly
   */
 createTransaction: async (data: CreateTransactionDto): Promise<Transaction> => {
  const subcategoryId = Number(data.subcategory_id);
  if (isNaN(subcategoryId)) {
    throw new Error("Invalid subcategory_id");
  }

  const subcategory = await subcategoryRepo.findOne({
    where: { id: subcategoryId },
    relations: ['category'],
  });

  if (!subcategory) {
    throw new Error(`Subcategory with ID ${subcategoryId} not found`);
  }

  if (!subcategory.category) {
    throw new Error(`Subcategory ${subcategory.id} is not linked to any category`);
  }

  const accountId = Number(data.account_id);
  if (isNaN(accountId)) {
    throw new Error("Invalid account_id");
  }

  const userId = Number(data.user_id);
  if (isNaN(userId)) {
    throw new Error("Invalid user_id");
  }

  const account = await accountRepo.findOne({
    where: { id: accountId, user: { id: userId } },
  });

  if (!account) {
    throw new Error(`Account with ID ${accountId} not found or does not belong to user ${userId}`);
  }

  const amount = Number(data.amount);
  if (isNaN(amount)) {
    throw new Error("Invalid amount");
  }

  const categoryId = Number(subcategory.category.id);

  console.log(`Creating transaction - Category ID: ${categoryId}, Amount: ${amount}`);

  if (categoryId === 1) {
    account.amount += amount;
  } else if (categoryId === 2) {
    account.amount -= amount;
  } else {
    console.warn(`⚠️ Unrecognized category ID (${categoryId}) - account amount unchanged`);
  }

  await accountRepo.save(account);

  const transaction = transactionRepo.create({
    user: { id: userId },
    subcategory: subcategory,
    account: account,
    amount: amount,
    transaction_date: new Date(data.transaction_date),
    note: data.note || "",
  });

  return transactionRepo.save(transaction);
},
updateTransaction: async (
  id: number,
  data: Partial<CreateTransactionDto>
): Promise<Transaction | null> => {
  const transaction = await transactionRepo.findOne({
    where: { id },
    relations: ["user", "account"],
  });

  if (!transaction) return null;

  // ✅ Handle amount update and adjust account balance
  if (data.amount !== undefined && data.amount !== transaction.amount) {
    const newAmount = Number(data.amount);
    if (isNaN(newAmount)) throw new Error("Invalid amount");

    const delta = newAmount - transaction.amount;

    const account = await accountRepo.findOne({
      where: { id: transaction.account.id, user: { id: transaction.user.id } },
    });
    if (!account) throw new Error("Account not found or does not belong to user");

    account.amount += delta;
    await accountRepo.save(account);

    transaction.amount = newAmount;
  }

  // ✅ Handle note update
  if (data.note !== undefined) {
    transaction.note = data.note;
  }

  return transactionRepo.save(transaction);
},

  /**
   * Delete a transaction
   */
  deleteTransaction: async (id: number): Promise<boolean> => {
    const transaction = await transactionRepo.findOne({
      where: { id },
      relations: ["user", "account"],
    });
    if (!transaction) return false;

    const account = await accountRepo.findOne({
      where: { id: transaction.account.id, user: { id: transaction.user.id } },
    });
    if (!account) throw new Error("Account not found or does not belong to user");

    // Reverse the amount impact from the account balance when deleting
    account.amount -= Number(transaction.amount);
    await accountRepo.save(account);

    const result = await transactionRepo.delete(id);
    return result.affected ? result.affected > 0 : false;
  },
};
