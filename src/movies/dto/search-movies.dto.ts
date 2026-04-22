import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  Max,
  Min,
} from 'class-validator';

export enum Genre {
  ACTION = 'action',
  COMEDY = 'comedy',
  DRAMA = 'drama',
  HORROR = 'horror',
  SCI_FI = 'sci-fi',
  THRILLER = 'thriller',
  ROMANCE = 'romance',
  DOCUMENTARY = 'documentary',
  ANIMATION = 'animation',
}

export class SearchMoviesDto {
  @ApiPropertyOptional({
    enum: Genre,
    description:
      'Géneros disponibles: action, comedy, drama, horror, sci-fi, thriller, romance, documentary, animation',
    example: 'sci-fi',
  })
  @IsOptional()
  @IsEnum(Genre, {
    message:
      'genre debe ser uno de: action, comedy, drama, horror, sci-fi, thriller, romance, documentary, animation',
  })
  genre?: string;

  @ApiPropertyOptional({
    type: Number,
    minimum: 1888,
    maximum: 2030,
    description: 'Año de producción (1888-2030)',
    example: 2010,
  })
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'year debe ser un número entero' })
  @Min(1888, { message: 'year debe ser mayor o igual a 1888' })
  @Max(2030, { message: 'year debe ser menor o igual a 2030' })
  year?: number;

  @ApiPropertyOptional({
    type: Number,
    minimum: 0.0,
    maximum: 10.0,
    description: 'Rating mínimo para filtrar películas (0.0-10.0)',
    example: 8.5,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'minRating debe ser un número decimal' })
  @Min(0.0, { message: 'minRating debe ser mayor o igual a 0.0' })
  @Max(10.0, { message: 'minRating debe ser menor o igual a 10.0' })
  minRating?: number;
}