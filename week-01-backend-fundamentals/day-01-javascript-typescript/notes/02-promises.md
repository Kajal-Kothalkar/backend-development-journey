# Promises

1. **Promise**
   - Represents the future result of an asynchronous operation.
   - Used to handle success or failure.

2. **Promise States**
   - Pending – operation in progress.
   - Fulfilled – operation successful.
   - Rejected – operation failed.

3. **Creating Promises**
   - Created using the `Promise` constructor.
   - Accepts an executor function.

4. **resolve()**
   - Fulfills a Promise with a result.

5. **reject()**
   - Rejects a Promise with a failure reason.

6. **then()**
   - Handles successful Promise results.

7. **catch()**
   - Handles Promise rejection.

8. **finally()**
   - Executes after Promise settles, regardless of outcome.

9. **Promise Chaining**
   - Connects multiple `.then()` operations.
   - Each step can use the previous step's returned value.

10. **Returning Values**
    - Returned values are passed to the next `.then()`.
    - Returned Promises are awaited by the chain.

11. **Promise Rejection and Propagation**
    - Rejection travels through the Promise chain.
    - A `.catch()` can handle it.

12. **Promise.all()**
    - Runs multiple Promises concurrently.
    - Fulfills when all fulfill.
    - Rejects if any input rejects.

13. **Promise.allSettled()**
    - Waits for all Promises to settle.
    - Returns each Promise's outcome.

14. **Promise.race()**
    - Settles with the first Promise that settles.

15. **Promise.any()**
    - Fulfills with the first fulfilled Promise.
    - Rejects if all Promises reject.

16. **Multiple Asynchronous Operations**
    - Use Promise combinators to manage multiple operations.
    - Choose based on whether all results or individual outcomes are needed.

17. **Sequential Execution**
    - Operations execute one after another.
    - Used when one operation depends on another.

18. **Parallel Execution**
    - Independent operations are started together.
    - Can reduce total waiting time.

19. **Backend Usage**
    - Database queries.
    - API requests.
    - File operations.
    - Multiple independent service calls.

