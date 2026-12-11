import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';
import { AppModule } from './../src/app.module.js';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/books')
      .expect(200);
  });

  it('/books/1 (GET)', () => {
    return request(app.getHttpServer())
      .get('/books/1')
      .expect(200);
  });

  it('/books (POST) should reject unauthenticated users', () => {
    return request(app.getHttpServer())
      .post('/books')
      .send({})
      .expect(401);
  });

  afterEach(async () => {
    await app.close();
  });
});
