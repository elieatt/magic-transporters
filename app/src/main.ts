import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { dbUrl } from './database/db.config';
import mongoose from 'mongoose';

async function bootsrap() {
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

  app.listen(PORT);
}

bootsrap();
