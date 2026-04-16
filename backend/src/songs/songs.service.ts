import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from './song.entity';
import { CreateSongDto } from './dto/create-song.dto';
import { UpdateSongDto } from './dto/update-song.dto';

@Injectable()
export class SongsService {
  constructor(
    @InjectRepository(Song)
    private songsRepository: Repository<Song>,
  ) {}

  async create(createSongDto: CreateSongDto, userId: string, userLogin: string): Promise<Song> {
    const song = this.songsRepository.create({
      ...createSongDto,
      user_id: userId,
      user: userLogin,
    });
    return this.songsRepository.save(song);
  }

  async findAllByUser(userId: string): Promise<Song[]> {
    return this.songsRepository.find({ where: { user_id: userId }, order: { author: 'ASC' } });
  }

  async findOne(id: string): Promise<Song> {
    const song = await this.songsRepository.findOne({ where: { id } });
    if (!song) {
      throw new NotFoundException(`Song with ID ${id} not found`);
    }
    return song;
  }

  async update(id: string, updateSongDto: UpdateSongDto, userId: string): Promise<Song> {
    const song = await this.findOne(id);
    if (song.user_id !== userId) {
      throw new NotFoundException('You are not the owner of this song');
    }
    Object.assign(song, updateSongDto);
    return this.songsRepository.save(song);
  }

  async remove(id: string, userId: string): Promise<void> {
    const song = await this.findOne(id);
    if (song.user_id !== userId) {
      throw new NotFoundException('You are not the owner of this song');
    }
    await this.songsRepository.remove(song);
  }

  async copy(originalId: string, userId: string, userLogin: string): Promise<Song> {
    const originalSong = await this.findOne(originalId);
    const newSong = this.songsRepository.create({
      name: originalSong.name,
      author: originalSong.author,
      author_id: originalSong.author_id,
      text: originalSong.text,
      copylink: originalSong.copylink,
      user_id: userId,
      user: userLogin,
    });
    return this.songsRepository.save(newSong);
  }

  async search(userId: string, query: string): Promise<Song[]> {
    return this.songsRepository
      .createQueryBuilder('song')
      .where('song.user_id = :userId', { userId })
      .andWhere('(song.name ILIKE :query OR song.author ILIKE :query)', { query: `%${query}%` })
      .getMany();
  }

  async updateStatus(id: string, status: string, userId: string): Promise<Song> {
    const song = await this.findOne(id);
    if (song.user_id !== userId) {
      throw new NotFoundException('You are not the owner of this song');
    }
    song.status = status;
    return this.songsRepository.save(song);
  }
}
