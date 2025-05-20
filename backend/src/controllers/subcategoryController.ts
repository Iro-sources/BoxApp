import { Request, Response } from "express";
import {
  subcategoryService,
  CreateSubcategoryDto,
} from "../services/subcategoryService";

export const subcategoryController = {
  /**
   * Get all subcategories
   */
  getAllSubcategories: async (req: Request, res: Response): Promise<void> => {
    try {
      const subcategories = await subcategoryService.getAllSubcategories();
      res.json(subcategories);
    } catch (error) {
      console.error("Error retrieving subcategories:", error);
      res
        .status(500)
        .json({ message: "Error retrieving subcategories", error });
    }
  },

  /**
   * Get subcategories by category ID
   */
  getSubcategoriesByCategoryId: async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const categoryId = parseInt(req.params.categoryId);
    if (isNaN(categoryId)) {
      res.status(400).json({ message: "Invalid or missing categoryId param" });
      return;
    }

    const subcategories =
      await subcategoryService.getSubcategoriesByCategoryId(categoryId);

    res.json(subcategories);
  } catch (error) {
    console.error("Error retrieving subcategories:", error);
    res.status(500).json({ message: "Error retrieving subcategories", error });
  }
},

  /**
   * Get a subcategory by ID
   */
  getSubcategoryById: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const subcategory = await subcategoryService.getSubcategoryById(id);

      if (!subcategory) {
        res.status(404).json({ message: "Subcategory not found" });
        return;
      }

      res.json(subcategory);
    } catch (error) {
      console.error("Error retrieving subcategory:", error);
      res.status(500).json({ message: "Error retrieving subcategory", error });
    }
  },

  /**
   * Create a new subcategory
   */
  createSubcategory: async (req: Request, res: Response): Promise<void> => {
    try {
      const subcategoryData: CreateSubcategoryDto = {
        ...req.body,
        created_by_user: (req as any).user?.userId,
      };
      const subcategory = await subcategoryService.createSubcategory(
        subcategoryData
      );
      res.status(201).json(subcategory);
    } catch (error) {
      console.error("Error creating subcategory:", error);
      res.status(500).json({ message: "Error creating subcategory", error });
    }
  },

  /**
   * Update a subcategory
   */
  updateSubcategory: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const subcategoryData: CreateSubcategoryDto = req.body;
      const subcategory = await subcategoryService.updateSubcategory(
        id,
        subcategoryData
      );

      if (!subcategory) {
        res.status(404).json({ message: "Subcategory not found" });
        return;
      }

      res.json(subcategory);
    } catch (error) {
      console.error("Error updating subcategory:", error);
      res.status(500).json({ message: "Error updating subcategory", error });
    }
  },

  /**
   * Delete a subcategory
   */
  deleteSubcategory: async (req: Request, res: Response): Promise<void> => {
    try {
      const id = parseInt(req.params.id);
      const deleted = await subcategoryService.deleteSubcategory(id);

      if (!deleted) {
        res.status(404).json({ message: "Subcategory not found" });
        return;
      }

      res.status(204).send();
    } catch (error) {
      console.error("Error deleting subcategory:", error);
      res.status(500).json({ message: "Error deleting subcategory", error });
    }
  },
};
