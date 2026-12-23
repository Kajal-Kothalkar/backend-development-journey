# NestJS Request Lifecycle

1. Request lifecycle describes how an HTTP request travels through a NestJS application.
2. The lifecycle starts when a client sends an HTTP request.
3. Middleware processes the request first.
4. Guards decide whether the request is allowed.
5. Interceptors execute their initial logic.
6. Pipes validate and transform incoming data.
7. The controller receives the processed request.
8. The service performs the required business logic.
9. The controller returns the result.
10. Interceptors can transform the response before it reaches the client.
11. Exception filters handle exceptions during request processing.
12. The final response is sent to the client.

## Request Flow

Client → Middleware → Guards → Interceptors (before) → Pipes → Controller → Service → Interceptors (after) → Client

**Exception Filters:** Handle exceptions and prepare error responses instead of the normal response flow.