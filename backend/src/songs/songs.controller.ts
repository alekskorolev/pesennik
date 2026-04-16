import { Controller, Get, Post, Body, Param, Delete, UseGuards, Request, Query } from '@nestjs/common';
import { SongsService } from './songs.service';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('api')
export class SongsController {
  constructor(private readonly songsService: SongsService) {}

  @UseGuards(JwtAuthGuard)
  @Get('list')
  async findAll(@Request() req) {
    return this.songsService.findAllByUser(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('song/:id')
  async findOne(@Param('id') id: string) {
    return this.songsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('create')
  async create(@Body() createSongDto: CreateSongDto, @Request() req) {
    return this.songsService.create(createSongDto, req.user.id, req.user.login);
  }

  @UseGuards(JwtAuthGuard)
  @Post('updatesong/:id')
  async update(
    @Param('id') id: string,
    @Body() updateSongDto: UpdateSongDto,
    @Request() req,
  ) {
    return this.songsService.update(id, updateSongDto, req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Get('deletesong/:id')
  async remove(@Param('id') id: string, @Request() req) {
    await this.songsService.remove(id, req.user.id);
    return { success: true };
  }

  @UseGuards(JwtAuthGuard)
  @Get('copy/:sing_id')
  async copy(@Param('sing_id') singId: string, @Request() req) {
    return this.songsService.copy(singId, req.user.id, req.user.login);
  }

  @UseGuards(JwtAuthGuard)
  @Get('search')
  async search(@Query('query') query: string, @Request() req) {
    return this.songsService.search(req.user.id, query);
  }

  @UseGuards(JwtAuthGuard)
  @Post('sing/:sing_id/learn/:type')
  async updateStatus(
    @Param('sing_id') singId: string,
    @Param('type') type: string,
    @Request() req,
  ) {
    const validTypes = ['yes', 'no', 'in'];
    if (!validTypes.includes(type)) {
      throw new Error('Incorrect type');
    }
    return this.songsService.updateStatus(singId, type, req.user.id);
  }
}
