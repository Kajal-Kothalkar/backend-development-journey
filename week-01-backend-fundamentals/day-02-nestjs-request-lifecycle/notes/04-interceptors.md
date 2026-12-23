# Interceptors

1. Interceptors run before and after the controller handler.
2. They can control or modify request and response handling.
3. Interceptors implement the `NestInterceptor` interface.
4. They contain an `intercept()` method.
5. They use `ExecutionContext` and `CallHandler`.
6. `CallHandler` allows the controller handler to execute.
7. Interceptors can modify the response returned by the controller.
8. Common uses:
   - Logging execution time.
   - Transforming response data.
   - Caching responses.
   - Handling response formats.
9. Interceptors use RxJS Observables.
10. They can run at global, controller or route level.