import express from 'express';
import { subcategoryController } from '../controllers';
import { authenticateToken } from '../middelwares';

const router = express.Router();

// Subcategory routes (all require authentication)
router.use(authenticateToken);

router.get('/api/subcategories', subcategoryController.getAllSubcategories);

router.get('/api/categories/:categoryId/subcategories', subcategoryController.getSubcategoriesByCategoryId);

router.get('/api/subcategories/:id', subcategoryController.getSubcategoryById);
router.post('/api/subcategories', subcategoryController.createSubcategory);
router.put('/api/subcategories/:id', subcategoryController.updateSubcategory);
router.delete('/api/subcategories/:id', subcategoryController.deleteSubcategory);

export default router;
