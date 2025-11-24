import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRentalDto } from './dto/create-rental.dto';
import { UpdateRentalDto } from './dto/update-rental.dto';
import { Rental } from './entities/rental.entity';
import { Car } from '../cars/entities/car.entity';
import { User } from '../users/entities/user.entity';

@Injectable()
export class RentalsService {
  constructor(
    @InjectRepository(Rental)
    private rentalsRepository: Repository<Rental>,
    @InjectRepository(Car)
    private carsRepository: Repository<Car>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createRentalDto: CreateRentalDto) {
    const { carId, userId, startDate, endDate } = createRentalDto;

    // 1. בדיקה שהרכב קיים
    const car = await this.carsRepository.findOneBy({ id: carId });
    if (!car) throw new NotFoundException('Car not found');

    // 2. בדיקה שהרכב פנוי
    if (!car.isAvailable) {
      throw new BadRequestException('Car is currently unavailable');
    }

    // 3. בדיקה שהמשתמש קיים
    const user = await this.usersRepository.findOneBy({ id: userId });
    if (!user) throw new NotFoundException('User not found');

    // 4. חישוב מספר הימים והמחיר
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // חישוב הפרש הזמן במילי-שניות
    const diffTime = Math.abs(end.getTime() - start.getTime());
    // המרה לימים (עיגול כלפי מעלה)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 

    if (diffDays <= 0) {
        throw new BadRequestException('End date must be after start date');
    }

    const totalPrice = diffDays * car.dailyPrice;

    // 5. יצירת ההשכרה
    const rental = this.rentalsRepository.create({
      ...createRentalDto,
      totalPrice, // המחיר שחישבנו
      car,        // הקשר לרכב
      user,       // הקשר למשתמש
    });

    await this.rentalsRepository.save(rental);

    // 6. עדכון הרכב ל"לא זמין" (תפוס)
    await this.carsRepository.update(carId, { isAvailable: false });

    return rental;
  }

  findAll() {
    // מביא גם את המידע על הרכב והיוזר המקושרים (relations)
    return this.rentalsRepository.find({
      relations: ['car', 'user'], 
    });
  }

  async findOne(id: string) {
    const rental = await this.rentalsRepository.findOne({
      where: { id },
      relations: ['car', 'user'],
    });
    if (!rental) throw new NotFoundException(`Rental with ID ${id} not found`);
    return rental;
  }

  // פונקציה להחזרת רכב (סיום השכרה)
  async returnCar(id: string) {
    const rental = await this.findOne(id);
    
    // מסמנים שהוחזר היום
    rental.returnedAt = new Date();
    rental.status = 'completed' as any;
    
    // משחררים את הרכב שיהיה פנוי לאחרים
    await this.carsRepository.update(rental.car.id, { isAvailable: true });
    
    return this.rentalsRepository.save(rental);
  }

  // כרגע לא נממש עדכון רגיל כי זה מסובך עם מחירים, נשאיר בסיסי
  update(id: string, updateRentalDto: UpdateRentalDto) {
    return `This action updates a #${id} rental`;
  }

  remove(id: string) {
    return this.rentalsRepository.delete(id);
  }
}