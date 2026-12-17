import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type CommunityType = 'estate' | 'school' | 'cooperative' | 'other';

@Schema({ timestamps: true })
export class Community {
  @Prop({ required: true, trim: true })
  name!: string;

  @Prop({ required: true, unique: true, lowercase: true })
  slug!: string;

  @Prop({ trim: true, default: '' })
  description!: string;

  @Prop({
    required: true,
    enum: ['estate', 'school', 'cooperative', 'other'],
    default: 'other',
  })
  type!: CommunityType;
}

export type CommunityDocument = HydratedDocument<Community>;
export const CommunitySchema = SchemaFactory.createForClass(Community);

CommunitySchema.index({ name: 'text', description: 'text' });