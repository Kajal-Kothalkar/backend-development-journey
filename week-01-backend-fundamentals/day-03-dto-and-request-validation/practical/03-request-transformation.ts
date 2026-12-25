import { Type } from 'class-transformer';
import {
    IsInt,
    IsString,
    Min,
    Max,
} from 'class-validator';

export class CreateUserTransformDto {

    @IsString()
    name!: string;

    @Type(() => Number)
    @IsInt()
    @Min(18)
    @Max(100)
    age!: number;
}