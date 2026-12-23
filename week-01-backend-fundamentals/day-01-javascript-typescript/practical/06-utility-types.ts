interface User {
    id: number;
    name: string;
    email: string;
    age: number;
}


// Partial

type UpdateUser = Partial<User>;

const updateUser: UpdateUser = {
    name: "Kajal",
};


// Required

type RequiredUser = Required<User>;


// Pick

type UserBasicInfo = Pick<User, "id" | "name">;

const basicInfo: UserBasicInfo = {
    id: 1,
    name: "Kajal",
};


// Omit

type CreateUser = Omit<User, "id">;


// Readonly

type ReadonlyUser = Readonly<User>;


// Record

type UserRoles = Record<string, string>;

const roles: UserRoles = {
    admin: "Full access",
    user: "Limited access",
};


// Exclude and Extract

type AllStatus = "active" | "inactive" | "pending";

type ExcludedStatus = Exclude<AllStatus, "pending">;

type SelectedStatus = Extract<AllStatus, "active" | "pending">;


// ReturnType

function getUser() {
    return {
        id: 1,
        name: "Kajal",
    };
}

type UserResult = ReturnType<typeof getUser>;


// Parameters

function createAccount(name: string, age: number) {}

type AccountParameters = Parameters<typeof createAccount>;


// NonNullable

type UserName = string | null | undefined;

type ValidUserName = NonNullable<UserName>;


// Awaited

type PromiseResult = Awaited<Promise<string>>;


console.log(updateUser, basicInfo, roles);

export {};