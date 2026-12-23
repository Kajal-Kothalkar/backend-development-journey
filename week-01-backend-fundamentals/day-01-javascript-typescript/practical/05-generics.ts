
// 1. Generic Function

function getValue<T>(value: T): T {
    return value;
}

console.log(getValue<string>("Hello"));
console.log(getValue<number>(100));


// 2. Multiple Generic Parameters

function getPair<T, U>(first: T, second: U) {
    return { first, second };
}

console.log(getPair<number, string>(1, "Kajal"));


// 3. Generic Interface

interface User {
    id: number;
    name: string;
    email: string;
}

interface ApiResponse<T> {
    success: boolean;
    data: T;
}

const response: ApiResponse<User> = {
    success: true,
    data: {
        id: 1,
        name: "Kajal",
        email: "kajal@example.com",
    },
};

console.log(response);


// 4. Generic Constraint

function getLength<T extends { length: number }>(value: T): number {
    return value.length;
}

console.log(getLength("Backend"));
console.log(getLength([1, 2, 3]));


// 5. Generic Class

class Repository<T> {
    private data: T[];

    constructor(data: T[]) {
        this.data = data;
    }

    getAll(): T[] {
        return this.data;
    }

    findAll(): T[] {
        return this.data;
    }
}

const userRepository = new Repository<User>([
    {
        id: 1,
        name: "Kajal",
        email: "kajal@example.com",
    },
]);

console.log(userRepository.findAll());

export {};
