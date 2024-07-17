import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { dbUrl } from './database/db.config';
import mongoose from 'mongoose';

import { exceptionHandler } from './common/middlewares/exception.filter.middleware';

async function bootstrap() {
  const app = express();
  const PORT = process.env.NODE_DOCKER_PORT || 8080;
  try {
    await mongoose.connect(dbUrl);
  } catch (e) {
    console.log('Error connecting to mongodb.');
  }

  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.get('/', (req, res) => {
    res.json('Halo');
  });

  app.use(exceptionHandler);
  app.listen(PORT);
}

bootstrap();
