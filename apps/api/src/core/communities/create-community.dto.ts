import { IsIn, IsString, MinLength, ValidateIf } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @MinLength(3)
  name!: string;

  @IsString()
  description!: string;

  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type!: 'estate' | 'school' | 'cooperative' | 'other';
}

export class UpdateCommunityDto {
  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  @MinLength(3)
  name?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsString()
  description?: string;

  @ValidateIf((_, value) => value !== undefined)
  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type?: 'estate' | 'school' | 'cooperative' | 'other';
}