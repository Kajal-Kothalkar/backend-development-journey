# Request Transformation

## 1. Request Transformation
- Request transformation means converting incoming request values into the required data types or formats.
- NestJS supports transformation using `ValidationPipe` and `class-transformer`.
- Helps ensure that data reaches the controller in the expected format.

## 2. Why Request Transformation is used
- Convert incoming string values into numbers or other expected types.
- Convert plain objects into DTO class instances.
- Maintain consistent data types.
- Simplify request handling in controllers.

## 3. Enabling Transformation


- `transform: true` enables transformation of incoming request data.
- Plain objects can be converted into DTO class instances.

#

- `@Type(() => Number)` converts the incoming value into a number.
- `@IsInt()` checks whether the transformed value is an integer.



## 6. Validation vs Transformation

| Validation | Transformation |
|---|---|
| Checks whether data is valid | Converts data into the required format |
| Uses `class-validator` | Uses `class-transformer` |
| Example: `@IsEmail()` | Example: `@Type(() => Number)` |
| Rejects invalid data | Changes the representation or type of data |

## 7. Important Decorators

| Decorator | Purpose |
|---|---|
| `@Type()` | Converts values to a specified type |
| `@Transform()` | Applies custom transformation logic |
| `@Expose()` | Controls property exposure during transformation |
| `@Exclude()` | Excludes properties during transformation |

## 8. Important Points
- Request transformation can be enabled using `ValidationPipe`.
- `class-transformer` provides transformation decorators.
- `@Type()` is useful for converting values into numbers, dates and other types.
- Transformation and validation can be used together.
- Transformation does not automatically mean that the transformed value is valid.