# Guards

1. Guards decide whether a request is allowed to access a route.
2. They are mainly used for authentication and authorization.
3. Guards implement the `CanActivate` interface.
4. They contain a `canActivate()` method.
5. `canActivate()` returns a boolean or a Promise/Observable of a boolean.
6. `true` allows the request to continue.
7. `false` blocks the request.
8. Guards can access route and request information through `ExecutionContext`.
9. Common uses:
   - Checking whether a user is logged in.
   - Checking user roles.
   - Restricting access to certain routes.
10. Guards execute after middleware and before interceptors and pipes.