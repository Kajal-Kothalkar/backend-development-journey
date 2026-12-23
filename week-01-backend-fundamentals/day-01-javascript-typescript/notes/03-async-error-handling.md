

# Asynchronous Error Handling

1. **Synchronous Errors**
   - Occur during immediate code execution.
   - Can be handled using `try...catch`.

2. **Asynchronous Errors**
   - Occur during asynchronous operations.
   - Usually handled through Promise rejection or async/await.

3. **try...catch**
   - `try` contains code that may fail.
   - `catch` handles the error.

4. **async/await Error Handling**
   - Use `try...catch` around awaited operations.
   - Rejected Promises throw errors at `await`.

5. **Rejected Promises**
   - Represent failed asynchronous operations.
   - Handle using `.catch()` or `try...catch` with `await`.

6. **Error Propagation**
   - Errors can move from one function to its caller.
   - Caller can handle the propagated error.

7. **Throwing Errors from Async Functions**
   - Throwing inside an async function rejects its returned Promise.

8. **Promise Chain Errors**
   - Errors from earlier chain operations propagate to `.catch()`.

9. **Unhandled Promise Rejections**
   - Occur when rejection has no appropriate handler.
   - Can cause Node.js process termination.

10. **Custom Errors**
    - Create application-specific error classes.
    - Examples: NotFoundError, ValidationError and AuthenticationError.

11. **Parallel Operation Errors**
    - `Promise.all()` rejects when an input rejects.
    - `Promise.allSettled()` allows each result to be checked separately.

12. **Backend Importance**
    - Handle errors at appropriate layers.
    - Return meaningful HTTP error responses.
    - Log errors.
    - Avoid exposing sensitive internal details.

