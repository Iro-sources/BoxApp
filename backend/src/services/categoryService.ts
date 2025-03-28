import { Category, categoryRepo } from "../entities";

export interface CreateCategoryDto {
  name: string;
}

export const categoryService = {
  /**
   * Get all categories
   */
  getAllCategories: async (): Promise<Category[]> => {
    return categoryRepo.find({
      relations: ["subcategories"],
    });
  },

  /**
   * Get a category by ID
   */
  getCategoryById: async (id: number): Promise<Category | null> => {
    return categoryRepo.findOne({
      where: { id },
      relations: ["subcategories"],
    });
  },

  /**
   * Create a new category
   */
  createCategory: async (data: CreateCategoryDto): Promise<Category> => {
    const category = categoryRepo.create(data);
    return categoryRepo.save(category);
  },

  /**
   * Update a category
   */
  updateCategory: async (
    id: number,
    data: CreateCategoryDto
  ): Promise<Category | null> => {
    const category = await categoryRepo.findOne({ where: { id } });
    if (!category) return null;

    categoryRepo.merge(category, data);
    return categoryRepo.save(category);
  },

  /**
   * Delete a category
   */
  deleteCategory: async (id: number): Promise<boolean> => {
    const result = await categoryRepo.delete(id);
    return result.affected ? result.affected > 0 : false;
  },
};
