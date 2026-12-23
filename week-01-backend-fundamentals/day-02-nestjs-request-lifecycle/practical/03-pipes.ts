import {
    Injectable,
    PipeTransform,
    ArgumentMetadata,
    BadRequestException
} from '@nestjs/common';

@Injectable()
export class CustomParseIntPipe implements PipeTransform {
    transform(value: any, metadata: ArgumentMetadata): number {
        const parsedValue = parseInt(value, 10);

        if (isNaN(parsedValue)) {
            throw new BadRequestException('Value must be a number');
        }

        return parsedValue;
    }
}