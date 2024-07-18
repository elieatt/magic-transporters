import { plainToClass } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { RequestHandler, Request, Response, NextFunction } from 'express';
import { HttpException } from '../classes/http-exception.class';
import { StatusCodes } from 'http-status-codes';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function validateRequest<T extends Record<string, any>>(
    type: new () => T,
    target: 'body' | 'query'
): RequestHandler {
    return async (req: Request, res: Response, next: NextFunction) => {
        let object = target === 'body' ? req.body : req.query;

        object = plainToClass(type, object);

        const errors = await validate(object);

        if (errors.length > 0) {
            const message = errors
                .map((error: ValidationError) =>
                    Object.values(error.constraints ?? 'Value-error')
                )
                .join(', ');
            next(new HttpException(message, StatusCodes.BAD_REQUEST));
        } else {
            req[target] = object;

            next();
        }
    };
}
