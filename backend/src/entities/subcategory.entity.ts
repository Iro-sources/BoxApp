import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
} from "typeorm";
import { Category } from "./category.entity";
import { User } from "./user.entity";
import { Transaction } from ".";

@Entity("subcategories")
export class Subcategory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true })
  name: string;

  @Column()
  category_id: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: "created_by_user" })
  created_by_user: User;

  @ManyToOne(() => Category, (category) => category.subcategories)
  @JoinColumn({ name: "category_id" })
  category: Category;

  @OneToMany(() => Transaction, (transaction) => transaction.subcategory)
  transactions: Transaction[];
}
