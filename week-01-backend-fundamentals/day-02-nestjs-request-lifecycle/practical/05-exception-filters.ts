import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException
} from '@nestjs/common';

import { Request, Response } from 'express';

@Catch(HttpException)
export class CustomExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost): void {

        const context = host.switchToHttp();

        const response = context.getResponse<Response>();
        const request = context.getRequest<Request>();

        const status = exception.getStatus();

        response.status(status).json({
            statusCode: status,
            message: exception.message,
            path: request.url,
            timestamp: new Date().toISOString()
        });
    }
}