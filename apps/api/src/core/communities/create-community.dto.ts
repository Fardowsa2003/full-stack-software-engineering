import { IsIn, IsMongoId, IsString, MinLength } from 'class-validator';

export class CreateCommunityDto {
  @IsString()
  @MinLength(3)
  name!: string;

  @IsString()
  description!: string;

  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type!: 'estate' | 'school' | 'cooperative' | 'other';

  @IsMongoId()
  userId!: string;
}