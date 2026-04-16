import { IsString, IsOptional } from 'class-validator';

export class CreateSongDto {
  @IsString()
  name: string;

  @IsString()
  author: string;

  @IsString()
  text: string;

  @IsOptional()
  @IsString()
  copylink?: string;
}
