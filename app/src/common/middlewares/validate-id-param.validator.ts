import { isMongoId } from 'class-validator';
import { RequestHandler, Request, Response, NextFunction } from 'express';
import { HttpException } from '../classes/http-exception.class';
import { StatusCodes } from 'http-status-codes';

export function validateIdParam(paramName: string): RequestHandler {
    return async (req: Request, res: Response, next: NextFunction) => {
        const id = req.params[paramName];
        if (!isMongoId(id)) {
            next(
                new HttpException(
                    `${paramName} must be a valid mongoId.`,
                    StatusCodes.BAD_REQUEST
                )
            );
        } else {
            next();
        }
    };
}
