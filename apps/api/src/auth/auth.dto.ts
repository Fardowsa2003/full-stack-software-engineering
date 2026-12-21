import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { CreateUserDto } from '../core/users/create-user.dto.js';

export class RegisterDto extends CreateUserDto {
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password!: string;
}

export class LoginDto {
  @IsEmail()
  email!: string;

  @IsString()
  password!: string;
}