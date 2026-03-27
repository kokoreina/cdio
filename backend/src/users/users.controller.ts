import {
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { UsersService } from './users.service';

@Controller('admin/users')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('ADMIN')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll() {
    return this.usersService.findAllForAdmin();
  }

  @Get('stats')
  getStats() {
    return this.usersService.getAdminStats();
  }

  @Get(':id/activity')
  getActivity(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUserActivityForAdmin(id);
  }

  @Delete(':id')
  remove(
    @Param('id', ParseIntPipe) id: number,
    @CurrentUser() admin: { userId: number },
  ) {
    return this.usersService.deleteUserByAdmin(id, admin.userId);
  }
}
