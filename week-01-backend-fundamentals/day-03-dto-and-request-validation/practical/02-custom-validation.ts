import {
    registerDecorator,
    ValidationArguments,
    ValidationOptions,
    ValidatorConstraint,
    ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({
    name: 'isNoSpaces',
    async: false,
})
export class IsNoSpacesConstraint
    implements ValidatorConstraintInterface {

    validate(value: string): boolean {
        return typeof value === 'string' && !/\s/.test(value);
    }

    defaultMessage(args: ValidationArguments): string {
        return `${args.property} must not contain spaces`;
    }
}

export function IsNoSpaces(
    validationOptions?: ValidationOptions,
) {
    return function (object: object, propertyName: string) {
        registerDecorator({
            name: 'isNoSpaces',
            target: object.constructor,
            propertyName: propertyName,
            ...(validationOptions && { options: validationOptions }),
            validator: IsNoSpacesConstraint,
        });
    };
}