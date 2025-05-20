import { Request, Response } from "express";
import { accountService, CreateAccountDto } from "../services/accountService";

export const accountController = {
  
 createWallet: async (req: Request, res: Response) => {
  try {
    const { name, amount } = req.body;
    const parsedAmount = parseFloat(amount);
    const user_id = (req as any).user.userId;

    // Improved validation

if (!name || isNaN(parsedAmount)) {
  return res.status(400).json({ message: "Name and valid amount are required" });
}
    const wallet = await accountService.createWallet({ name, amount, user_id });
    res.status(201).json(wallet);
  } catch (error) {
    console.error("Error creating wallet:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
},


getWalletsByUser: async (req: Request, res: Response): Promise<Response> => {
  try {
    const userId = (req as any).user.userId; // Fetch user ID from the request
    const wallets = await accountService.getWalletsByUser(userId); // Fetch wallets by user ID

    // If the user has no wallets, send showCreateWalletModal: true
    if (!wallets || wallets.length === 0) {
      return res.status(200).json({ wallets: [], showCreateWalletModal: true });
    }

    // If the user has wallets, return them with showCreateWalletModal: false
    return res.status(200).json({ wallets, showCreateWalletModal: false });
  } catch (error) {
    console.error('Error fetching wallets:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
},

updateWallet: async (req: Request, res: Response) => {
  try {
    const walletId = parseInt(req.params.id);
    const { name, amount } = req.body;
    const user_id = (req as any).user.userId;

    // Improved validation
    if (amount !== undefined && (typeof amount !== "number" || isNaN(amount))) {
      return res.status(400).json({ message: "Amount must be a valid number" });
    }

    const updatedWallet = await accountService.updateWallet(walletId, { name, amount, user_id });

    if (!updatedWallet) {
      return res.status(404).json({ message: "Wallet not found or not authorized" });
    }

    res.status(200).json(updatedWallet);  // Explicit status code for success
  } catch (error) {
    console.error("Error updating wallet:", error);
    res.status(500).json({ message: "Internal server error", error });
  }
},

deleteWallet: async (req: Request, res: Response) => {
  try {
    const walletId = parseInt(req.params.id);
    const user_id = (req as any).user.userId;

    const deleted = await accountService.deleteWallet(walletId, user_id);

    if (!deleted) {
      return res.status(404).json({ message: "Wallet not found or not authorized" });
    }

    res.status(204).send();
  } catch (error) {
    console.error("Error deleting wallet:", error);
    res.status(500).json({ message: "Internal server error" });
  }
},
};
