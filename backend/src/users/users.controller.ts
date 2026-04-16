import { Controller, Get, Post, Body, Param, UseGuards, Request, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('users')
  async findAll() {
    const users = await this.usersService.findAll();
    return { error: null, success: true, users };
  }

  @UseGuards(JwtAuthGuard)
  @Post('user/addinfo')
  async updateUserInfo(@Body() body: any, @Request() req) {
    const { firstname, secondname, vklink, bdate } = body;
    return this.usersService.updateUserInfo(
      req.user.id,
      firstname,
      secondname,
      vklink,
      new Date(bdate),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('user/toggleCollapse')
  async toggleCollapse(@Request() req) {
    return this.usersService.toggleCollapse(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('api/password/change')
  async changePassword(@Body() body: any, @Request() req) {
    const { old_password, new_password1 } = body;
    return this.usersService.changePassword(req.user.id, old_password, new_password1);
  }
}
