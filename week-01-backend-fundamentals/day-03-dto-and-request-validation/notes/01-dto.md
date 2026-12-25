# DTO (Data Transfer Object)

## 1. DTO
- Stands for Data Transfer Object.
- An object used to transfer data between different parts of an application.
- In NestJS, commonly used to define the structure of incoming API request data.
- Usually implemented using TypeScript classes.

## 2. Why DTOs are used
- **Define data structure:** Specify which properties an API expects.
- **Type safety:** Define expected data types using TypeScript.
- **Validation:** Apply validation rules using `class-validator`.
- **Consistency:** Maintain a consistent request structure.
- **Security:** Control accepted properties when combined with `ValidationPipe` and `whitelist`.


## 5. DTO Validation
- TypeScript types provide compile-time type checking.
- TypeScript types alone do not validate incoming data at runtime.
- `class-validator` provides validation decorators.
- NestJS `ValidationPipe` performs runtime validation when configured.

## 6. Important Decorators

| Decorator | Purpose |
|---|---|
| `@IsString()` | Checks whether value is a string |
| `@IsEmail()` | Checks valid email format |
| `@IsNotEmpty()` | Checks that value is not empty |
| `@MinLength()` | Checks minimum string length |
| `@IsInt()` | Checks whether value is an integer |
| `@IsOptional()` | Skips other validators for undefined or null values |

## 7. Important Points
- DTOs are generally implemented using classes in NestJS.
- DTOs define the expected shape of request data.
- DTOs can be used for request bodies, query parameters and other data transfer operations.
- DTOs can be combined with `class-validator` and `class-transformer`.