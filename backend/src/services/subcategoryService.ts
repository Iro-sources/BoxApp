import {
  categoryRepo,
  Subcategory,
  subcategoryRepo,
  userRepo,
} from "../entities";

export interface CreateSubcategoryDto {
  name: string;
  category_id: number;
  created_by_user?: number;
}

export const subcategoryService = {
  /**
   * Get all subcategories
   */
  getAllSubcategories: async (): Promise<Subcategory[]> => {
    return subcategoryRepo.find({
      relations: ["category", "created_by_user"],
    });
  },

  /**
   * Get subcategories by category ID
   * categories from the database?
   */
  getSubcategoriesByCategoryId: async (
    categoryId: number
  ): Promise<Subcategory[]> => {
    return subcategoryRepo.find({
      where: { category_id: categoryId },
      relations: ["category"]
    });
  },

  /**
   * Get a subcategory by ID
   * categories the user created by
   */
  getSubcategoryById: async (id: number): Promise<Subcategory | null> => {
    return subcategoryRepo.findOne({
      where: { id },
      relations: ["category", "created_by_user"],
    });
  },

  /**
   * Create a new subcategory
   */
  createSubcategory: async (
    data: CreateSubcategoryDto
  ): Promise<Subcategory> => {
    const createdByUser = await userRepo.findOne({
      where: { id: data.created_by_user },
    });
    if (!createdByUser) {
      throw new Error("User not found");
    }
    const category = await categoryRepo.findOne({
      where: { id: data.category_id },
    });
    if (!category) {
      throw new Error("Category not found");
    }

    return subcategoryRepo.save({
      name: data.name,
      category: category,
      created_by_user: createdByUser,
    });
  },

  /**
   * Update a subcategory
   */
  updateSubcategory: async (
    id: number,
    data: CreateSubcategoryDto
  ): Promise<Subcategory | null> => {
    const subcategory = await subcategoryRepo.findOne({ where: { id } });
    if (!subcategory) return null;

    const createdByUser = await userRepo.findOne({
      where: { id: data.created_by_user },
    });
    if (!createdByUser) {
      throw new Error("User not found");
    }
    const category = await categoryRepo.findOne({
      where: { id: data.category_id },
    });
    if (!category) {
      throw new Error("Category not found");
    }

    subcategoryRepo.update(id, {
      name: data.name,
      category: category,
      created_by_user: createdByUser,
    });
    return subcategoryRepo.save(subcategory);
  },

  /**
   * Delete a subcategory
   */
  deleteSubcategory: async (id: number): Promise<boolean> => {
    const result = await subcategoryRepo.delete(id);
    return result.affected ? result.affected > 0 : false;
  },
};
