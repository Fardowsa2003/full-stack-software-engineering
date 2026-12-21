import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Community, CommunityDocument } from './community.schema.js';
import { CreateCommunityDto, UpdateCommunityDto } from './create-community.dto.js';
import { slugify } from './slugify.js';
import { UsersService } from '../users/users.service.js';
import { MembershipsService } from '../memberships/memberships.service.js';
import { MembershipRole } from '../memberships/membership.schema.js';

@Injectable()
export class CommunitiesService {
  constructor(
    @InjectModel(Community.name)
    private readonly communities: Model<CommunityDocument>,
    private readonly users: UsersService,
    private readonly memberships: MembershipsService,
  ) {}

  async create(dto: CreateCommunityDto, userId: string): Promise<CommunityDocument> {
    await this.users.assertExists(userId);

    const community = await this.communities.create({
      name: dto.name,
      description: dto.description,
      type: dto.type,
      slug: slugify(dto.name),
    });

    try {
      await this.memberships.add(community.id, userId, MembershipRole.ADMIN);
    } catch (err) {
      await this.communities.deleteOne({ _id: community._id });
      throw err;
    }
    return community;
  }

  async findAll(q?: string): Promise<CommunityDocument[]> {
    return q
      ? this.communities
          .find({ $text: { $search: q } }, { score: { $meta: 'textScore' } })
          .sort({ score: { $meta: 'textScore' } })
          .exec()
      : this.communities.find().exec();
  }

  async findOne(id: string): Promise<CommunityDocument> {
    const community = await this.communities.findById(id).exec();
    if (!community) throw new NotFoundException(`Community ${id} not found`);
    return community;
  }

  async addMember(communityId: string, userId: string) {
    await this.findOne(communityId);
    await this.users.assertExists(userId);
    return this.memberships.add(communityId, userId, MembershipRole.MEMBER);
  }

  async update(id: string, dto: UpdateCommunityDto): Promise<CommunityDocument> {
    const community = await this.findOne(id);
    community.set(dto);
    return community.save();
  }
}
