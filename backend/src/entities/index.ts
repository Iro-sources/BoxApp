import { AppDataSource } from "../config";
import { User } from "./user.entity";
import { Category } from "./category.entity";
import { Subcategory } from "./subcategory.entity";
import { Transaction } from "./transaction.entity";
import {Account } from "./account.entity";

export const userRepo = AppDataSource.getRepository(User);
export const categoryRepo = AppDataSource.getRepository(Category);
export const subcategoryRepo = AppDataSource.getRepository(Subcategory);
export const transactionRepo = AppDataSource.getRepository(Transaction);
export const accountRepo = AppDataSource.getRepository(Account)

export { User, Category, Subcategory, Transaction, Account};
