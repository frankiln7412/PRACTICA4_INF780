import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiQuery,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';
import { SearchMoviesDto } from './dto/search-movies.dto';
import { FindAllMoviesDto } from './dto/find-all-movies.dto';
import { Movie } from './entities/movie.entity';

@ApiTags('movies')
@Controller('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {}

  @Post()
  @ApiCreatedResponse({ type: Movie })
  @ApiOperation({ summary: 'Crear una nueva película' })
  create(@Body() createMovieDto: CreateMovieDto): Promise<Movie> {
    return this.moviesService.create(createMovieDto);
  }

  @Get()
  @ApiOkResponse({ type: [Movie] })
  @ApiOperation({ summary: 'Obtener todas las películas con filtros opcionales' })
  findAll(@Query() query: FindAllMoviesDto): Promise<Movie[]> {
    return this.moviesService.findAll(query);
  }

  // ⭐ NUEVO ENDPOINT: Buscar películas
  // ⚠️ IMPORTANTE: Este método DEBE estar ANTES de findOne(:id)
  @Get('search')
  @ApiOperation({
    summary: 'Buscar películas con filtros opcionales',
    description:
      'Retorna películas que coincidan con los filtros combinados (AND). Todos los parámetros son opcionales.',
  })
  @ApiQuery({
    name: 'genre',
    required: false,
    enum: [
      'action',
      'comedy',
      'drama',
      'horror',
      'sci-fi',
      'thriller',
      'romance',
      'documentary',
      'animation',
    ],
    description: 'Géneros disponibles',
    example: 'sci-fi',
  })
  @ApiQuery({
    name: 'year',
    required: false,
    type: Number,
    description: 'Año de producción (1888-2030)',
    example: 2010,
  })
  @ApiQuery({
    name: 'minRating',
    required: false,
    type: Number,
    description: 'Rating mínimo (0.0-10.0)',
    example: 8.5,
  })
  @ApiResponse({
    status: 200,
    description: 'Array de películas que coinciden con los filtros',
    type: [Movie],
  })
  @ApiResponse({
    status: 422,
    description: 'Error de validación en los parámetros',
  })
  async search(@Query() filters: SearchMoviesDto): Promise<Movie[]> {
    return this.moviesService.search(filters);
  }

  @Get(':id')
  @ApiOkResponse({ type: Movie })
  @ApiOperation({ summary: 'Obtener una película por ID' })
  findOne(@Param('id') id: string): Promise<Movie> {
    return this.moviesService.findOne(id);
  }

  @Patch(':id')
  @ApiOkResponse({ type: Movie })
  @ApiOperation({ summary: 'Actualizar parcialmente una película' })
  update(
    @Param('id') id: string,
    @Body() updateMovieDto: UpdateMovieDto,
  ): Promise<Movie> {
    return this.moviesService.update(id, updateMovieDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Eliminar una película' })
  remove(@Param('id') id: string): Promise<void> {
    return this.moviesService.remove(id);
  }
}