import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler
} from '@nestjs/common';

import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    intercept(
        context: ExecutionContext,
        next: CallHandler
    ): Observable<any> {

        console.log('Before controller execution');

        const startTime = Date.now();

        return next.handle().pipe(
            tap(() => {
                console.log('After controller execution');

                console.log(
                    `Execution time: ${Date.now() - startTime}ms`
                );
            })
        );
    }
}