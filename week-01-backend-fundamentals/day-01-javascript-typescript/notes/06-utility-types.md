# Utility Types

1. **Utility Types**
   - Built-in TypeScript types.
   - Transform existing types into new types.
   - Reduce repetitive type definitions.

2. **Partial**
   - Makes all properties optional.
   - Useful for update DTOs.

3. **Required**
   - Makes all properties mandatory.

4. **Pick**
   - Selects specific properties from an existing type.
   - Useful for smaller response structures.

5. **Omit**
   - Excludes selected properties.
   - Useful for removing IDs or sensitive fields from input types.

6. **Readonly**
   - Makes all properties readonly.
   - Prevents reassignment through that reference.

7. **Record**
   - Creates an object type with defined key and value types.
   - Useful for configuration and lookup objects.

8. **Exclude**
   - Removes specified members from a union type.

9. **Extract**
   - Selects matching members from a union type.

10. **ReturnType**
    - Extracts a function's return type.

11. **Parameters**
    - Extracts function parameter types as a tuple.

12. **NonNullable**
    - Removes `null` and `undefined` from a type.

13. **Awaited**
    - Extracts the resolved type of a Promise.

14. **Combining Utility Types**
    - Multiple utility types can be combined.
    - Example: `Partial<Omit<User, "id">>`.

15. **Backend Usage**
    - DTO definitions.
    - API response structures.
    - Create and update operations.
    - Excluding sensitive fields.
    - Reusing existing entity types.

16. **Important**
    - Utility types work at compile time.
    - They do not perform runtime validation or modify actual objects.

