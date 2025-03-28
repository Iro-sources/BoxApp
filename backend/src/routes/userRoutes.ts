import express from 'express';
import { userController } from '../controllers';
import { authenticateToken } from '../middelwares';

const router = express.Router();

// User routes
router.get('/api/users', userController.getAllUsers);
router.get('/api/profile', authenticateToken, userController.getProfile);

export default router;