import {
    Controller,
    Get,
    Param,
    UseGuards,
    UseInterceptors,
    UseFilters,
    UsePipes
} from '@nestjs/common';

import { AuthGuard } from './02-guards';
import { LoggingInterceptor } from './04-interceptors';
import { CustomExceptionFilter } from './05-exception-filters';
import { CustomParseIntPipe } from './03-pipes';

@Controller('users')
@UseGuards(AuthGuard)
@UseInterceptors(LoggingInterceptor)
@UseFilters(CustomExceptionFilter)
export class LifecycleController {

    @Get(':id')
    getUser(
        @Param('id', CustomParseIntPipe) id: number
    ) {
        return {
            message: 'User fetched successfully',
            userId: id
        };
    }
}