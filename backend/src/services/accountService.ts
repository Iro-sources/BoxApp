import { Account, accountRepo } from "../entities";

// Data Transfer Object for creating an account
export interface CreateAccountDto {
  name: string;
  amount: number;
  user_id: number;  // user_id linked to the logged-in user
}

export const accountService = {
  // Fetch wallets for a specific user
  getWalletsByUser: async (userId: number): Promise<Account[]> => {
  const wallets = await accountRepo.find({
    where: { user: { id: userId } },
    relations: ["user"],
  });

  // Log the fetched wallets to check the amount value
  console.log('Fetched wallets:', wallets);

  return wallets;
},

  
  // Create a new wallet (account)
  createWallet: async (data: CreateAccountDto): Promise<Account> => {
    // Link the wallet with the user by using user_id
    const wallet = accountRepo.create({
      name: data.name,
      amount: data.amount,
      user: { id: data.user_id }, // Link to user
    });
    return accountRepo.save(wallet); // Save the wallet to the database
  },

  // Get wallet by ID
  getWalletById: async (id: number): Promise<Account | null> => {
    return accountRepo.findOne({ where: { id } });
  },

  // Update an existing wallet
  updateWallet: async (
    id: number,
    data: { name?: string; amount?: number; user_id: number }
  ): Promise<Account | null> => {
    const wallet = await accountRepo.findOne({
      where: { id },
      relations: ["user"],
    });

    if (!wallet || wallet.user.id !== data.user_id) {
      return null; // Return null if wallet doesn't belong to the user
    }

    if (data.name !== undefined) wallet.name = data.name;
    if (data.amount !== undefined) wallet.amount = data.amount;

    return accountRepo.save(wallet); // Save the updated wallet
  },

  // Delete an existing wallet
  deleteWallet: async (
    id: number,
    user_id: number
  ): Promise<boolean> => {
    const wallet = await accountRepo.findOne({
      where: { id },
      relations: ["user"],
    });

    if (!wallet || wallet.user.id !== user_id) {
      return false; // Return false if wallet doesn't belong to the user
    }

    await accountRepo.remove(wallet); // Remove the wallet from the database
    return true;
  },
};
