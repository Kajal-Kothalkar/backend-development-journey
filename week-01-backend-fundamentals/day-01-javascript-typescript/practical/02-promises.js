// Promise Basics

function getUser() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ id: 1, name: "Kajal" });
        }, 1000);
    });
}

getUser()
    .then((user) => {
        console.log("User:", user);
        return user.name;
    })
    .then((name) => {
        console.log("Name:", name);
    })
    .catch((error) => {
        console.log("Error:", error.message);
    })
    .finally(() => {
        console.log("Promise completed");
    });


// Promise.all()

const task1 = Promise.resolve("Task 1 completed");
const task2 = Promise.resolve("Task 2 completed");

Promise.all([task1, task2]).then((results) => {
    console.log("Promise.all:", results);
});