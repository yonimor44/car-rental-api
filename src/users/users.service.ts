import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async create(createUserDto: CreateUserDto) {
    // 1. בדיקה האם האימייל כבר קיים במערכת
    const existingUser = await this.usersRepository.findOne({
      where: { email: createUserDto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Email already exists');
    }

    // 2. הצפנת הסיסמה (Hashing)
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(createUserDto.password, salt);

    // 3. יצירת האובייקט לשמירה
    const user = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword, // שומרים את המוצפנת במקום הרגילה
    });

    // 4. שמירה ב-DB והחזרה ללקוח
    return this.usersRepository.save(user);
  }

  // --- שאר הפונקציות (נשאיר אותן בסיסיות בינתיים) ---

  findAll() {
    return this.usersRepository.find();
  }

  // פונקציה חשובה שנשתמש בה ב-Login בהמשך
  async findOneByEmail(email: string) {
    return this.usersRepository.findOne({ 
      where: { email },
      select: ['id', 'email', 'password', 'role', 'fullName'] // כאן נצטרך את הסיסמה לבדיקה
    });
  }

  findOne(id: string) {
    return this.usersRepository.findOneBy({ id });
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    return this.usersRepository.update(id, updateUserDto);
  }

  remove(id: string) {
    return this.usersRepository.delete(id);
  }
}