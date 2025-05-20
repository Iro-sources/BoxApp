import { Account, accountRepo, userRepo } from "../entities";

// Data Transfer Object for creating an account
export interface CreateAccountDto {
  name: string;
  amount: number;
  user_id: number;  // user_id linked to the logged-in user
}

export const accountService = {
  // Fetch wallets for a specific user
  getWalletsByUser: async (userId: number) => {
    const user = await userRepo.findOne({
      where: { id: userId },
      relations: ["account"], 
    });

    if (!user || !user.account) return [];

    return user.account.map(wallet => ({
      userId: user.id,
      walletId: wallet.id,
      walletName: wallet.name,
      balance: wallet.amount,
    }));
  },

  // Create a new wallet (account)
  createWallet: async (data: CreateAccountDto): Promise<Account> => {
    const wallet = accountRepo.create({
      name: data.name,
      amount: data.amount,
      user: { id: data.user_id }, // Link to user
    });
    return accountRepo.save(wallet);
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
      return null;
    }

    if (data.name !== undefined) wallet.name = data.name;
    if (data.amount !== undefined) wallet.amount = data.amount;

    return accountRepo.save(wallet);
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
      return false;
    }

    await accountRepo.remove(wallet);
    return true;
  },
};

export function getWalletById(wallet_id: any) {
  throw new Error("Function not implemented.");
}
