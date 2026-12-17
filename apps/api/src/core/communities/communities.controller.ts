import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { CommunitiesService } from './communities.service.js';
import { CreateCommunityDto } from './create-community.dto.js';
import { AddMemberDto } from '../memberships/dto/add-member.dto.js';
import { ParseObjectIdPipe } from '../common/parse-object-id.pipe.js';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communities: CommunitiesService) {}

  @Post()
  create(@Body() dto: CreateCommunityDto) {
    return this.communities.create(dto);
  }

  @Get()
  findAll(@Query('q') q?: string) {
    return this.communities.findAll(q);
  }

  @Get(':id')
  findOne(@Param('id', ParseObjectIdPipe) id: string) {
    return this.communities.findOne(id);
  }

  @Post(':id/members')
  addMember(@Param('id', ParseObjectIdPipe) id: string, @Body() dto: AddMemberDto) {
    return this.communities.addMember(id, dto.userId);
  }
}
