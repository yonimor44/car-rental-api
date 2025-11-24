import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // 1. פונקציה לבדוק שהשם והסיסמה נכונים
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    
    // אם אין משתמש או שהסיסמה לא תואמת להצפנה
    if (!user || !(await bcrypt.compare(pass, user.password))) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // אם הכל טוב, נחזיר את המשתמש (בלי הסיסמה)
    const { password, ...result } = user;
    return result;
  }

  // 2. פונקציה שמייצרת את הטוקן
  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload), // יצירת הטוקן
    };
  }
}