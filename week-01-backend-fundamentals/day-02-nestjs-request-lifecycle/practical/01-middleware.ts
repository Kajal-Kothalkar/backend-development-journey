function loggerMiddleware(req: any, res: any, next: Function): void {
    console.log(`Request Method: ${req.method}`);
    console.log(`Request URL: ${req.url}`);

    next();
}

const request = {
    method: 'GET',
    url: '/users'
};

const response = {};

function next(): void {
    console.log('Request passed to the next step.');
}

loggerMiddleware(request, response, next);