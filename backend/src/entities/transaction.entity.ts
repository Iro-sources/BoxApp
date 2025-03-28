import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from "typeorm";
import { User } from "./user.entity";
import { Subcategory } from "./subcategory.entity";

@Entity("transactions")
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  subcategory_id: number;

  @Column("decimal", { precision: 10, scale: 2 })
  amount: number;

  @Column("date")
  transaction_date: Date;

  @Column("text", { nullable: true })
  note: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user: User;

  @ManyToOne(() => Subcategory, (subcategory) => subcategory.transactions)
  @JoinColumn({ name: "subcategory_id" })
  subcategory: Subcategory;
}
