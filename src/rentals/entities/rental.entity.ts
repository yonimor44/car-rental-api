import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Car } from '../../cars/entities/car.entity';


export enum RentalStatus {
  ACTIVE = 'active',       // הרכב כרגע אצל הלקוח
  COMPLETED = 'completed', // הוחזר
  CANCELLED = 'cancelled', // בוטל לפני שהתחיל
}

@Entity()
export class Rental {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({
    type: 'enum',
    enum: RentalStatus,
    default: RentalStatus.ACTIVE
  })
  status: RentalStatus;

  @Column({ nullable: true })
  returnedAt: Date; // מתי הוחזר בפועל



  // קשר ליוזר: הרבה השכרות -> משתמש אחד
  @ManyToOne(() => User, (user) => user.rentals, { eager: true }) 
  user: User;

  // קשר לרכב: הרבה השכרות -> רכב אחד
  @ManyToOne(() => Car, (car) => car.rentals, { eager: true })
  car: Car;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}