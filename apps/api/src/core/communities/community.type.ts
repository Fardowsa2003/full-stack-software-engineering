export type CommunityType = 'estate' | 'school' | 'cooperative' | 'other';

export interface Community {
  id: string;
  name: string;
  description: string;
  type: CommunityType;
  createdAt: Date;
}