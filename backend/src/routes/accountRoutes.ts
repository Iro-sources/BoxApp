import express from "express";
import { accountController } from "../controllers/accountController";
import { authenticateToken } from '../middelwares';

const router = express.Router();

router.use(authenticateToken);

// Routes for wallet-related actions
router.post("/api/wallets", accountController.createWallet);
router.get("/api/wallets", accountController.getWalletsByUser);
router.put("/api/wallets/:id", accountController.updateWallet);
router.delete("/api/wallets/:id", accountController.deleteWallet);

export default router;
