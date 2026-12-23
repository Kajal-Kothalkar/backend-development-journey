# Pipes

1. Pipes process incoming data before it reaches the controller handler.
2. They are mainly used for validation and transformation.
3. Pipes implement the `PipeTransform` interface.
4. They contain a `transform()` method.
5. Validation checks whether incoming data is correct.
6. Transformation converts data into the required format.
7. Common built-in pipes:
   - `ValidationPipe`
   - `ParseIntPipe`
   - `ParseBoolPipe`
   - `ParseUUIDPipe`
   - `DefaultValuePipe`
8. `ParseIntPipe` converts a route parameter into a number.
9. `ValidationPipe` validates incoming DTO data.
10. Invalid data can result in a `BadRequestException`.