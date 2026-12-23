# Middleware

1. Middleware runs before the request reaches the controller.
2. It is used to process incoming requests.
3. It can access request (`req`), response (`res`) and `next`.
4. `req` contains information about the incoming request.
5. `res` is used to send a response.
6. `next()` passes control to the next step.
7. Middleware can be used for request logging, checking headers and adding request information.
8. Middleware is registered in a NestJS module.
9. Middleware generally runs before Guards.
10. If middleware neither sends a response nor calls `next()`, the request can remain pending.