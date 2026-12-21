import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  SetMetadata,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { isValidObjectId } from 'mongoose';
import { MembershipsService } from '../memberships/memberships.service.js';
import { MembershipRole } from '../memberships/membership.schema.js';

export const CommunityRoles = (...roles: MembershipRole[]) =>
  SetMetadata('communityRoles', roles);

@Injectable()
export class CommunityRolesGuard implements CanActivate {
  constructor(
    private reflector: Reflector,
    private memberships: MembershipsService,
  ) {}

  async canActivate(context: ExecutionContext) {
    const roles = this.reflector.get<MembershipRole[]>(
      'communityRoles',
      context.getHandler(),
    );
    if (!roles) return true;

    const { user, params } = context.switchToHttp().getRequest();
    const allowed =
      isValidObjectId(params.id) &&
      (await this.memberships.hasRole(params.id, user.id, roles));

    if (!allowed) throw new ForbiddenException();
    return true;
  }
}