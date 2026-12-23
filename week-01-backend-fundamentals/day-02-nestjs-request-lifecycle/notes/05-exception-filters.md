# Exception Filters

1. Exception filters handle errors that occur during request processing.
2. They control how error responses are returned to clients.
3. Custom exception filters implement the `ExceptionFilter` interface.
4. They contain a `catch()` method.
5. `@Catch()` specifies which exceptions a filter handles.
6. `HttpException` is the base class for NestJS HTTP exceptions.
7. Common built-in exceptions:
   - `BadRequestException` – 400
   - `UnauthorizedException` – 401
   - `ForbiddenException` – 403
   - `NotFoundException` – 404
   - `InternalServerErrorException` – 500
8. Filters can customize error response messages and status codes.
9. Filters can be registered globally, at controller level or at route level.
10. NestJS provides a built-in exception layer even without custom filters.