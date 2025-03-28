import express from 'express';
import { categoryController } from '../controllers';
import { authenticateToken } from '../middelwares';

const router = express.Router();

// Category routes (all require authentication)
router.use(authenticateToken);

router.get('/api/categories', categoryController.getAllCategories);
router.get('/api/categories/:id', categoryController.getCategoryById);
router.post('/api/categories', categoryController.createCategory);
router.put('/api/categories/:id', categoryController.updateCategory);
router.delete('/api/categories/:id', categoryController.deleteCategory);

export default router;
