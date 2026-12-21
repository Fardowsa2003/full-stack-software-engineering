import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import { CreateCommunityDto, UpdateCommunityDto } from './create-community.dto.js';
import { CommunityRoles, CommunityRolesGuard } from './community-roles.guard.js';
import { MembershipRole } from '../memberships/membership.schema.js';
import { ParseObjectIdPipe } from '../common/parse-object-id.pipe.js';
import { CurrentUser } from '../../auth/current-user.decorator.js';
import { Public } from '../../auth/public.decorator.js';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communities: CommunitiesService) {}

  @Post()
  create(@Body() dto: CreateCommunityDto, @CurrentUser() user: { id: string }) {
    return this.communities.create(dto, user.id);
  }

  @Public()
  @Get()
  findAll(@Query('q') q?: string) {
    return this.communities.findAll(q);
  }

  @Public()
  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.communities.findOne(id);
  }

  @Patch(':id')
  @UseGuards(CommunityRolesGuard)
  @CommunityRoles(MembershipRole.ADMIN)
  update(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: UpdateCommunityDto) {
    return this.communities.update(id, dto);
  }

  @Post(':id/members')
  addMember(
    @Param('id', ParseObjectIdPipe) id: string,
    @CurrentUser() user: { id: string },
  ) {
    return this.communities.addMember(id, user.id);
  }
}