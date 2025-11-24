import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCarDto } from './dto/create-car.dto';
import { UpdateCarDto } from './dto/update-car.dto';
import { Car } from './entities/car.entity';

@Injectable()
export class CarsService {
  constructor(
    @InjectRepository(Car)
    private carsRepository: Repository<Car>,
  ) {}

  create(createCarDto: CreateCarDto) {
    const car = this.carsRepository.create(createCarDto);
    return this.carsRepository.save(car);
  }

  findAll() {
    return this.carsRepository.find();
  }

  async findOne(id: string) {
    const car = await this.carsRepository.findOneBy({ id });
    if (!car) throw new NotFoundException(`Car with ID ${id} not found`);
    return car;
  }

  async update(id: string, updateCarDto: UpdateCarDto) {
    const car = await this.findOne(id); // מוודא שקיים
    // ממזג את המידע החדש עם הישן
    const updatedCar = this.carsRepository.merge(car, updateCarDto);
    return this.carsRepository.save(updatedCar);
  }

  async remove(id: string) {
    const car = await this.findOne(id);
    return this.carsRepository.remove(car);
  }
}