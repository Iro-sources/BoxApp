import { Request, Response } from "express";
import {
  categoryService,
  CreateCategoryDto,
} from "../services/categoryService";

export const categoryController = {
  /**
   * Get all categories
   */
  getAllCategories: async (req: Request, res: Response): Promise<void> => {
    try {
      // Fetch categories along with their subcategories (if necessary)
      const categories = await categoryService.getAllCategories();
      
      // Map the categories to the required format
      const formattedCategories = categories.map((category) => ({
        label: category.name, // Use the "name" field of the category
        value: category.id.toString(), // Convert "id" to string for consistency
      }));
  
      // Send the formatted categories to the frontend
      res.json(formattedCategories);
    } catch (error) {
      console.error("Error retrieving categories:", error);
      res.status(500).json({ message: "Error retrieving categories", error });
    }
  },

  /**
   * Get a category by ID
   */
  getCategoryById: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const category = await categoryService.getCategoryById(id);

      if (!category) {
        res.status(404).json({ message: "Category not found" });
        return;
      }

      res.json(category);
    } catch (error) {
      console.error("Error retrieving category:", error);
      res.status(500).json({ message: "Error retrieving category", error });
    }
  },

  /**
   * Create a new category
   */
  createCategory: async (req: Request, res: Response): Promise<void> => {
    try {
      const categoryData: CreateCategoryDto = req.body;
      const category = await categoryService.createCategory(categoryData);
      res.status(201).json(category);
    } catch (error) {
      console.error("Error creating category:", error);
      res.status(500).json({ message: "Error creating category", error });
    }
  },

  /**
   * Update a category
   */
  updateCategory: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const categoryData: CreateCategoryDto = req.body;
      const category = await categoryService.updateCategory(id, categoryData);

      if (!category) {
        res.status(404).json({ message: "Category not found" });
        return;
      }

      res.json(category);
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(500).json({ message: "Error updating category", error });
    }
  },

  /**
   * Delete a category
   */
  deleteCategory: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await categoryService.deleteCategory(id);

      if (!deleted) {
        res.status(404).json({ message: "Category not found" });
        return;
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting category:", error);
      res.status(500).json({ message: "Error deleting category", error });
    }
  },
};
