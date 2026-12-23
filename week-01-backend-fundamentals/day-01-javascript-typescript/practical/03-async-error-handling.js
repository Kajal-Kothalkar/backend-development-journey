// Synchronous Error Handling

try {
    throw new Error("Something went wrong");
} catch (error) {
    console.log("Caught error:", error.message);
}


// Async/Await Error Handling

async function getUser() {
    try {
        const user = await Promise.reject(
            new Error("User not found")
        );

        console.log(user);
    } catch (error) {
        console.log("Async error:", error.message);
    }
}

getUser();


// Custom Error

class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.name = "NotFoundError";
    }
}

try {
    throw new NotFoundError("Account not found");
} catch (error) {
    console.log(error.name, ":", error.message);
}