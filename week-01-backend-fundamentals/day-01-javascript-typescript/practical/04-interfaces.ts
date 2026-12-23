// Basic Interface

interface User {
    id: number;
    name: string;
    email: string;
}

const user: User = {
    id: 1,
    name: "Kajal",
    email: "kajal@example.com",
};


// Optional and Readonly Properties

interface Product {
    readonly id: number;
    name: string;
    description?: string;
}


// Interface Extension

interface Employee extends User {
    salary: number;
}

const employee: Employee = {
    id: 1,
    name: "Kajal",
    email: "kajal@example.com",
    salary: 30000,
};


// Interface for Function

interface CalculateTotal {
    (price: number, quantity: number): number;
}

const calculateTotal: CalculateTotal = (price, quantity) => {
    return price * quantity;
};

console.log("Total:", calculateTotal(500, 2));


// Interface vs Type

type Status = "active" | "inactive";

const accountStatus: Status = "active";

console.log(user, employee, accountStatus);