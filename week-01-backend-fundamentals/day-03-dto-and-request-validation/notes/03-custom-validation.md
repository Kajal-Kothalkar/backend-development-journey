# Custom Validation

## 1. Custom Validation
- Custom validation means creating our own validation rules.
- Used when built-in validation decorators do not satisfy specific application requirements.
- Implemented using `class-validator`.

## 2. Why Custom Validation is used
- Apply application-specific validation rules.
- Validate data according to business requirements.
- Reuse custom validation logic across multiple DTOs.
- Provide meaningful validation error messages.

## 3. Example Requirement

Username must not contain spaces.

Expected:
- `kajal22` → Valid
- `kajal 22` → Invalid

## 4. Custom Validation Components

### ValidatorConstraint
- Defines a custom validation class.
- Contains the actual validation logic.

### ValidatorConstraintInterface
- Interface implemented by a custom validation class.
- Requires the `validate()` method.

### validate()
- Checks whether the supplied value satisfies the custom rule.
- Returns `true` if valid and `false` otherwise.

### defaultMessage()
- Returns the default error message when validation fails.

### registerDecorator()
- Registers the custom validation decorator.
- Allows the rule to be used as a property decorator in DTOs.






## 8. Important Points
- Custom validation is used for application-specific rules.
- `ValidatorConstraint` defines the validation logic.
- `validate()` performs the validation.
- `defaultMessage()` provides an error message.
- `registerDecorator()` registers the custom decorator.
- Custom decorators can be reused in multiple DTOs.