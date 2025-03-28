import { AppDataSource } from "../config";
import { User } from "./user.entity";
import { Category } from "./category.entity";
import { Subcategory } from "./subcategory.entity";
import { Transaction } from "./transaction.entity";
export const userRepo = AppDataSource.getRepository(User);
export const categoryRepo = AppDataSource.getRepository(Category);
export const subcategoryRepo = AppDataSource.getRepository(Subcategory);
export const transactionRepo = AppDataSource.getRepository(Transaction);

export { User, Category, Subcategory, Transaction };
