import { ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsEnum, IsInt, IsNumber, IsOptional, Max, Min } from 'class-validator';
import { Genre } from '../entities/movie.entity';

export class FindAllMoviesDto {
  @ApiPropertyOptional({
    enum: Genre,
    description: 'Filtrar por género exacto',
    example: 'sci-fi',
  })
  @IsOptional()
  @IsEnum(Genre, {
    message:
      'genre debe ser uno de: action, comedy, drama, horror, sci-fi, thriller, romance, documentary, animation',
  })
  genre?: Genre;

  @ApiPropertyOptional({
    type: Number,
    minimum: 1888,
    maximum: 2030,
    description: 'Filtrar por año exacto',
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
    minimum: 0,
    maximum: 10,
    description: 'Filtrar películas con rating mayor o igual al valor',
    example: 9,
  })
  @IsOptional()
  @Type(() => Number)
  @IsNumber({}, { message: 'rating debe ser un número' })
  @Min(0, { message: 'rating debe ser mayor o igual a 0' })
  @Max(10, { message: 'rating debe ser menor o igual a 10' })
  rating?: number;
}
