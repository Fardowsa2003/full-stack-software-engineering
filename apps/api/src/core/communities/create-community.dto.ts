import { IsIn, IsString, MinLength } from 'class-validator';
import type { CommunityType } from './community.type.js';

export class CreateCommunityDto {
  @IsString()
  @MinLength(3)
  name!: string;

  @IsString()
  description!: string;

  @IsIn(['estate', 'school', 'cooperative', 'other'])
  type!: CommunityType;
}