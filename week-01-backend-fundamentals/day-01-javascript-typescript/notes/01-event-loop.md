

# Event Loop

1. **JavaScript Runtime**
   - Environment where JavaScript executes.
   - Provides engine, memory, APIs and asynchronous execution support.
   - Examples: Chrome(In Browser) and Node.js (Outside the browser).

2. **V8 Engine**
   - JavaScript engine developed by Google.
   - Converts and executes JavaScript code.
   - Handles memory management and garbage collection.

3. **Node.js Architecture**
   - V8 executes JavaScript.
   - Libuv supports event loop, asynchronous I/O and thread pool.
   - Node.js APIs provide file system, networking and other features.
   - Operating system handles many underlying I/O operations.

4. **Call Stack**
   - Tracks currently executing functions.
   - Follows LIFO (Last In, First Out).
   - Function is pushed when called and popped when completed.

5. **Event Loop**
   - Coordinates execution of asynchronous callbacks.
   - Allows Node.js to handle asynchronous operations without blocking the JavaScript thread unnecessarily.

6. **Callback Queue**
   - Holds callbacks waiting for execution in their respective event loop mechanisms.
   - Callback executes when selected by the event loop.

7. **Microtask Queue**
   - Handles microtasks after the current JavaScript operation.
   - Examples: Promise callbacks and `queueMicrotask()`.

8. **Synchronous Execution**
   - Executes code line by line.
   - Next operation waits for the current operation.
   - Can block execution.

9. **Asynchronous Execution**
   - Allows other code to execute while an operation is pending.
   - Results are handled later.
   - Examples: timers, database queries and file operations.

10. **Blocking Operations**
    - Prevent further JavaScript execution on the current thread until completion.
    - Example: `fs.readFileSync()`.

11. **Non-blocking Operations**
    - Allow JavaScript to continue while an operation is in progress.
    - Example: `fs.readFile()`.

12. **Node.js Event Loop Phases**
    - Timers
    - Pending callbacks
    - Idle, prepare
    - Poll
    - Check
    - Close callbacks

13. **setTimeout()**
    - Executes callback once after a minimum delay.
    - Does not guarantee exact execution time.

14. **setInterval()**
    - Repeatedly executes callback after a specified interval.
    - Can be stopped using `clearInterval()`.

15. **process.nextTick()**
    - Executes callback after the current operation.
    - Runs before Node.js proceeds to the next event loop phase.

16. **setImmediate()**
    - Executes callback in the Check phase.

17. **Microtasks vs Macrotasks**
    - Microtasks: Promise callbacks, `queueMicrotask()`.
    - Macrotasks: Common term for timer and I/O callbacks.
    - Node.js also maintains a separate nextTick queue.

18. **Execution Order**
    - Synchronous code executes first.
    - Node.js processes nextTick callbacks.
    - Promise microtasks are processed.
    - Event loop callbacks execute when eligible( Timer).

19. **Asynchronous I/O**
    - I/O means Input/Output.
    - Examples: database, file and network operations.
    - Node.js can continue other work while I/O is pending.
    - Completed operations make callbacks or Promise results available.

