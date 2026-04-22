import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { DataSource } from 'typeorm';
import { Movie } from '../src/movies/entities/movie.entity';
import { Genre } from '../src/movies/entities/movie.entity';

describe('Movies E2E', () => {
  let app: INestApplication;
  let dataSource: DataSource;

  const seedMovies = [
    {
      title: 'Inception',
      director: 'C. Nolan',
      genre: Genre.SCIFI,
      year: 2010,
      rating: 8.8,
      synopsis: 'A thief who steals corporate secrets through the use of dream-sharing technology.',
    },
    {
      title: 'Interstellar',
      director: 'C. Nolan',
      genre: Genre.SCIFI,
      year: 2014,
      rating: 8.6,
      synopsis: 'A team of explorers travel through a wormhole in space.',
    },
    {
      title: 'The Godfather',
      director: 'F. Coppola',
      genre: Genre.DRAMA,
      year: 1972,
      rating: 9.2,
      synopsis: 'The aging patriarch of an organized crime dynasty.',
    },
    {
      title: 'Pulp Fiction',
      director: 'Q. Tarantino',
      genre: Genre.DRAMA,
      year: 1994,
      rating: 8.9,
      synopsis: 'The lives of two mob hitmen, a boxer, a gangster and his wife.',
    },
    {
      title: 'The Dark Knight',
      director: 'C. Nolan',
      genre: Genre.ACTION,
      year: 2008,
      rating: 9.0,
      synopsis: 'When the menace known as the Joker wreaks havoc.',
    },
    {
      title: 'Toy Story',
      director: 'J. Lasseter',
      genre: Genre.ANIMATION,
      year: 1995,
      rating: 8.3,
      synopsis: 'A cowboy doll is accidentally knocked out the window.',
    },
  ];

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
        errorHttpStatusCode: 422,
      }),
    );
    await app.init();

    dataSource = moduleFixture.get<DataSource>(DataSource);
    await dataSource.query('DELETE FROM movies');

    const movieRepository = dataSource.getRepository(Movie);
    await movieRepository.save(seedMovies);
  });

  afterAll(async () => {
    await dataSource.query('DELETE FROM movies');
    await app.close();
  });

  // ==================== SECCIÓN D: PRUEBAS END-TO-END search() ====================

  describe('GET /movies/search (e2e)', () => {
    // D1: GET /movies/search sin filtros (retorna todas las películas)
    it('D1: GET /movies/search retorna todas las películas (6)', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body).toHaveLength(6);
    });

    // D2: GET /movies/search?genre=sci-fi (2 películas: Inception, Interstellar)
    it('D2: GET /movies/search?genre=sci-fi retorna 2 películas', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?genre=sci-fi')
        .expect(200);

      expect(response.body).toHaveLength(2);
      const titles = response.body.map((m: any) => m.title);
      expect(titles).toContain('Inception');
      expect(titles).toContain('Interstellar');
    });

    // D3: GET /movies/search?year=1994 (1 película: Pulp Fiction)
    it('D3: GET /movies/search?year=1994 retorna 1 película (Pulp Fiction)', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?year=1994')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].title).toBe('Pulp Fiction');
      expect(response.body[0].year).toBe(1994);
    });

    // D4: GET /movies/search?minRating=9.0 (2 películas: The Godfather, The Dark Knight)
    it('D4: GET /movies/search?minRating=9.0 retorna 2 películas', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?minRating=9.0')
        .expect(200);

      expect(response.body).toHaveLength(2);
      const titles = response.body.map((m: any) => m.title);
      expect(titles).toContain('The Godfather');
      expect(titles).toContain('The Dark Knight');

      response.body.forEach((movie: any) => {
          expect(Number(movie.rating)).toBeGreaterThanOrEqual(9.0);
        });
    });

    // D5: GET /movies/search?genre=drama&minRating=9.0 (1 película: The Godfather)
    it('D5: GET /movies/search?genre=drama&minRating=9.0 retorna 1 película (The Godfather)', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?genre=drama&minRating=9.0')
        .expect(200);

      expect(response.body).toHaveLength(1);
      expect(response.body[0].title).toBe('The Godfather');
      expect(response.body[0].genre).toBe('drama');
      expect(Number(response.body[0].rating)).toBeGreaterThanOrEqual(9.0);
    });

    // D6: GET /movies/search?genre=horror (0 películas, array vacío)
    it('D6: GET /movies/search?genre=horror retorna array vacío (HTTP 200)', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?genre=horror')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body).toHaveLength(0);
      expect(response.body).toEqual([]);
    });

    // D7: GET /movies/search?year=2030 (0 películas, array vacío)
    it('D7: GET /movies/search?year=2030 retorna array vacío (HTTP 200)', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?year=2030')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body).toHaveLength(0);
      expect(response.body).toEqual([]);
    });

    // D8: GET /movies/search?year=invalid (validación falla)
    it('D8: GET /movies/search?year=invalid retorna HTTP 422', async () => {
      const response = await request(app.getHttpServer())
        .get('/movies/search?year=invalid')
        .expect(422);

      expect(response.body).toHaveProperty('message');
      expect(response.body.statusCode).toBe(422);
    });
  });
});
