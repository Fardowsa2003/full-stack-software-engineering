import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Membership, MembershipDocument, MembershipRole } from './membership.schema.js';

@Injectable()
export class MembershipsService {
  constructor(
    @InjectModel(Membership.name) private readonly memberships: Model<MembershipDocument>,
  ) {}

  add(communityId: string, userId: string, role = MembershipRole.MEMBER) {
    return this.memberships.create({ community: communityId, user: userId, role });
  }

  async hasRole(communityId: string, userId: string, roles: MembershipRole[]) {
    const found = await this.memberships.exists({
      community: communityId,
      user: userId,
      role: { $in: roles },
    });
    return found !== null;
  }
}