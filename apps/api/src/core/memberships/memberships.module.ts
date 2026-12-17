import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Membership, MembershipSchema } from './membership.schema.js';
import { MembershipsService } from './memberships.service.js';

@Module({
  imports: [MongooseModule.forFeature([{ name: Membership.name, schema: MembershipSchema }])],
  providers: [MembershipsService],
  exports: [MembershipsService],
})
export class MembershipsModule {}
