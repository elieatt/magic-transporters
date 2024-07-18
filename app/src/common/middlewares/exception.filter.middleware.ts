import { StatusCodes } from 'http-status-codes';
import { HttpException } from '../classes/http-exception.class';
import { NextFunction, Request, Response } from 'express';

export const exceptionHandler = (
    err: Error,
    req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    next: NextFunction
) => {
    let status = 500;
    let message = 'Something went wrong';
    if (err instanceof HttpException) {
        status = err.status;
        message = err.message;
    } else if ((err.name = 'SyntaxError')) {
        (status = StatusCodes.BAD_REQUEST),
            (message = `${err.name}:${err.message}`);
    }

    return res.status(status).json({
        statusCode: status,
        message: message,
    });
};
