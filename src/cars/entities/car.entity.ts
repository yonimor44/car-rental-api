import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Rental } from '../../rentals/entities/rental.entity'; 

export enum CarCategory {
  COMPACT = 'compact',
  SUV = 'suv',
  LUXURY = 'luxury',
  VAN = 'van',
}

@Entity()
export class Car {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  brand: string; // יצרן (טויוטה)

  @Column()
  model: string; // דגם (קורולה)

  @Column()
  year: number;

  @Column()
  color: string;

  @Column({ unique: true })
  licensePlate: string; // מספר רכב

  // סוג decimal הוא קריטי לכסף. scale: 2 אומר שתי ספרות אחרי הנקודה (100.50)
  @Column({ type: 'decimal', precision: 10, scale: 2 }) 
  dailyPrice: number;

  @Column({ default: true })
  isAvailable: boolean; // האם הרכב פנוי פיזית כרגע?

  @Column({ nullable: true }) // שדה אופציונלי
  description: string;

  @Column({
    type: 'enum',
    enum: CarCategory,
    default: CarCategory.COMPACT,
  })
  category: CarCategory;
rentals: Rental[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}