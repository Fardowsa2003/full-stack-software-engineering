import { Type } from 'class-transformer';
import {
  IsArray,
  IsDefined,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';

export class ProfileDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsOptional()
  @IsString()
  bio?: string;
}

export class CreateUserDto {
  @IsEmail()
  email!: string;

  @IsDefined()
  @ValidateNested()
  @Type(() => ProfileDto)
  profile!: ProfileDto;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skills?: string[];
}