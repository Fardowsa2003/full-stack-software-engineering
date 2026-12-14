import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import type { Community } from './community.type.js';
import { CreateCommunityDto } from './create-community.dto.js';

@Injectable()
export class CommunitiesService {
  private communities: Community[] = [];

  async findAll(search?: string): Promise<Community[]> {
    if (!search) return this.communities;
    const q = search.toLowerCase();
    return this.communities.filter((c) => c.name.toLowerCase().includes(q));
  }

  async findOne(id: string): Promise<Community> {
    const community = this.communities.find((c) => c.id === id);
    if (!community) throw new NotFoundException(`Community ${id} not found`);
    return community;
  }

  async create(dto: CreateCommunityDto): Promise<Community> {
    const community: Community = {
      id: randomUUID(),
      name: dto.name,
      description: dto.description,
      type: dto.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}