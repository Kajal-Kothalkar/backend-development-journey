console.log("Start");

setTimeout(() => {
    console.log("Timer callback");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise callback");
});

process.nextTick(() => {
    console.log("Next tick callback");
});

setImmediate(() => {
    console.log("Immediate callback");
});

console.log("End");