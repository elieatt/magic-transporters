import 'reflect-metadata';
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import { dbUrl } from './database/db.config';
import mongoose from 'mongoose';
import { exceptionHandler } from './common/middlewares/exception.filter.middleware';
import { container } from 'tsyringe';
import { ApiRouter } from './api-router';
import swaggerUi from 'swagger-ui-express';
import * as swaggerDocument from './swagger.json';

async function bootstrap() {
    const app = express();
    const PORT = process.env.NODE_DOCKER_PORT || 8080;

    try {
        await mongoose.connect(dbUrl);
    } catch (e) {
        console.log('Error connecting to mongodb.');
    }

    const apiRouter = container.resolve(ApiRouter);

    app.use(express.json());

    app.use(express.urlencoded({ extended: true }));

    app.use('/api/v1/', apiRouter.router);

    app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

    app.use(exceptionHandler);

    app.listen(PORT);
}

bootstrap();
