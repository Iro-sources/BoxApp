import {Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,} from "typeorm";
import { User } from "./user.entity"; 

@Entity("account")
export class Account {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column("decimal", { precision: 10, scale: 2, default: 0.0 })
  amount: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: "user_id" })
  user: User;
}
