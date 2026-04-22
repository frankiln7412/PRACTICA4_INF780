import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ObjectLiteral, Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { MoviesService } from './movies.service';
import { Movie } from './entities/movie.entity';
import { Genre } from './entities/movie.entity';
import { CreateMovieDto } from './dto/create-movie.dto';
import { UpdateMovieDto } from './dto/update-movie.dto';

type MockRepository<T extends ObjectLiteral = any> = Partial<Record<keyof Repository<T>, jest.Mock>>;

const createMockRepository = <T extends ObjectLiteral = any>(): MockRepository<T> => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  merge: jest.fn(),
  remove: jest.fn(),
});

const movieData: CreateMovieDto = {
  title: 'Inception',
  director: 'Christopher Nolan',
  genre: Genre.SCIFI,
  year: 2010,
  rating: 8.8,
  synopsis: 'A thief who steals corporate secrets through the use of dream-sharing technology.',
};

const mockMovie: Movie = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  title: movieData.title,
  director: movieData.director,
  genre: movieData.genre,
  year: movieData.year,
  rating: movieData.rating,
  synopsis: movieData.synopsis ?? '',
  createdAt: new Date(),
  updatedAt: new Date(),
};

describe('MoviesService', () => {
  let service: MoviesService;
  let repository: MockRepository<Movie>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MoviesService,
        {
          provide: getRepositoryToken(Movie),
          useValue: createMockRepository(),
        },
      ],
    }).compile();

    service = module.get<MoviesService>(MoviesService);
    repository = module.get<MockRepository<Movie>>(getRepositoryToken(Movie));
  });

  it('El servicio debe estar definido', () => {
    expect(service).toBeDefined();
  });

  // ==================== SECCIÓN B: PRUEBAS DE search() ====================

  describe('search()', () => {
    const mockMovies = [
      {
        id: 'uuid-1',
        title: 'Inception',
        director: 'Christopher Nolan',
        genre: 'sci-fi',
        year: 2010,
        rating: 8.8,
        synopsis: 'A thief who steals corporate secrets',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'uuid-2',
        title: 'The Godfather',
        director: 'Francis Ford Coppola',
        genre: 'drama',
        year: 1972,
        rating: 9.2,
        synopsis: 'The aging patriarch of an organized crime dynasty',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 'uuid-3',
        title: 'Interstellar',
        director: 'Christopher Nolan',
        genre: 'sci-fi',
        year: 2014,
        rating: 8.6,
        synopsis: 'A team of explorers travel through a wormhole',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ];

    // B1: search() sin filtros debe retornar todas las películas
    it('B1: search() sin filtros debe retornar todas las películas', async () => {
      (repository.find as jest.Mock).mockResolvedValue(mockMovies);

      const result = await service.search({});

      expect(repository.find).toHaveBeenCalledWith({ where: {} });
      expect(result).toEqual(mockMovies);
      expect(result).toHaveLength(3);
    });

    // B2: search({ genre: 'drama' }) debe filtrar por género
    it('B2: search({ genre: "drama" }) debe construir filtro por género', async () => {
      const dramMovies = [mockMovies[1]];
      (repository.find as jest.Mock).mockResolvedValue(dramMovies);

      const result = await service.search({ genre: Genre.DRAMA });

      expect(repository.find).toHaveBeenCalledWith({
        where: { genre: 'drama' },
      });
      expect(result).toEqual(dramMovies);
      expect(result).toHaveLength(1);
    });

    // B3: search({ year: 2010 }) debe filtrar por año
    it('B3: search({ year: 2010 }) debe construir filtro por año', async () => {
      const inceptionOnly = [mockMovies[0]];
      (repository.find as jest.Mock).mockResolvedValue(inceptionOnly);

      const result = await service.search({ year: 2010 });

      expect(repository.find).toHaveBeenCalledWith({
        where: { year: 2010 },
      });
      expect(result).toEqual(inceptionOnly);
    });

    // B4: search({ minRating: 8.0 }) debe usar MoreThanOrEqual
    it('B4: search({ minRating: 8.0 }) debe usar MoreThanOrEqual de TypeORM', async () => {
      (repository.find as jest.Mock).mockResolvedValue(mockMovies);

      await service.search({ minRating: 8.0 });

      const callArgs = (repository.find as jest.Mock).mock.calls[0][0];
      expect(callArgs).toHaveProperty('where');
      expect(callArgs.where).toHaveProperty('rating');
      expect(callArgs.where.rating).toBeDefined();
    });

    // B5: search({ genre, year, minRating }) debe combinar los tres filtros
    it('B5: search() debe combinar los tres filtros con operador AND', async () => {
      const filtered = [mockMovies[0]];
      (repository.find as jest.Mock).mockResolvedValue(filtered);

      const result = await service.search({
        genre: Genre.SCIFI,
        year: 2010,
        minRating: 8.0,
      });

      const callArgs = (repository.find as jest.Mock).mock.calls[0][0];
      expect(callArgs.where).toMatchObject({
        genre: 'sci-fi',
        year: 2010,
      });
      expect(callArgs.where).toHaveProperty('rating');
      expect(result).toEqual(filtered);
    });

    // B6: search() debe retornar array vacío si no hay coincidencias
    it('B6: search() debe retornar array vacío si no hay coincidencias', async () => {
      (repository.find as jest.Mock).mockResolvedValue([]);

      const result = await service.search({ genre: Genre.HORROR });

      expect(repository.find).toHaveBeenCalledWith({
        where: { genre: 'horror' },
      });
      expect(result).toEqual([]);
      expect(result).toHaveLength(0);
    });
  });
});
