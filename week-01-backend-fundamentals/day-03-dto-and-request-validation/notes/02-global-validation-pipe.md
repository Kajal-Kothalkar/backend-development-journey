# Global Validation Pipe

## 1. ValidationPipe
- `ValidationPipe` is a built-in NestJS pipe.
- Used to validate incoming request data.
- Works with DTO classes and `class-validator` decorators.
- Can be applied globally, at controller level or at route level.

## 2. Why ValidationPipe is used
- Validates incoming request data.
- Rejects invalid data before it reaches the controller handler.
- Supports automatic transformation of incoming data.
- Helps prevent unexpected properties from being accepted.


```

## 4. Important Options

### whitelist
- Removes properties that do not have validation decorators in the DTO.
- Helps restrict incoming request properties.

```typescript
whitelist: true
```

### forbidNonWhitelisted
- Rejects requests containing properties that are not allowed by the DTO.
- Returns a `400 Bad Request` response.

```typescript
forbidNonWhitelisted: true
```

### transform
- Converts plain incoming request objects into DTO class instances.
- Enables transformation of incoming values when appropriate transformation metadata is configured.

```typescript
transform: true
```



## 6. Where Validation Happens

1. Client sends an HTTP request.
2. Controller receives the request.
3. `ValidationPipe` processes the DTO argument.
4. DTO validation decorators are checked.
5. If validation succeeds, data reaches the controller handler.
6. If validation fails, NestJS returns a `400 Bad Request` response.

## 7. Important Points
- `ValidationPipe` is provided by NestJS.
- `class-validator` provides validation decorators.
- `class-transformer` supports transformation.
- Global configuration applies to all relevant routes in the application.
- Validation failures prevent the controller handler from executing.