import express from 'express';
import { authController } from '../controllers';

const router = express.Router();

// Auth routes
router.post('/api/register', authController.createUser);
router.post('/api/login', authController.loginUser);

export default router;