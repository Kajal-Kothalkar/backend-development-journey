import {
    IsString,
    IsEmail,
    IsNotEmpty,
    MinLength,
    IsInt,
    Min,
    Max,
} from 'class-validator';

export class CreateUserDto {

    @IsString()
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsString()
    @MinLength(8)
    password: string;

    @IsInt()
    @Min(18)
    @Max(100)
    age: number;
}