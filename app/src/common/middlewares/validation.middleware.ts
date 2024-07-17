import { plainToClass } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';
import { RequestHandler, Request, Response, NextFunction } from 'express';
import { HttpException } from '../classes/http-exception.class';
import { StatusCodes } from 'http-status-codes';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function validationMiddleware<T extends Record<string, any>>(
  type: new () => T
): RequestHandler {
  return async (req: Request, res: Response, next: NextFunction) => {
    const errors = await validate(plainToClass(type, req.body));

    if (errors.length > 0) {
      const message = errors
        .map((error: ValidationError) =>
          Object.values(error.constraints ?? 'Value-error')
        )
        .join(', ');
      next(new HttpException(message, StatusCodes.BAD_REQUEST));
    } else {
      next();
    }
  };
}
