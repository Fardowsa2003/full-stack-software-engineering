import {
  ArgumentsHost, Catch, ConflictException, ExceptionFilter,
  HttpException, HttpStatus, Logger,
} from '@nestjs/common';
import { Response } from 'express';

@Catch()
export class MongoConflictFilter implements ExceptionFilter {
  private readonly logger = new Logger(MongoConflictFilter.name);

  catch(exception: any, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse<Response>();

    if (exception?.code === 11000) {
      const fields = Object.keys(exception.keyPattern ?? exception.keyValue ?? {});
      const err = new ConflictException(
        fields.length ? `Duplicate value for: ${fields.join(', ')}` : 'Duplicate value',
      );
      return res.status(err.getStatus()).json(err.getResponse());
    }
    if (exception instanceof HttpException) {
      return res.status(exception.getStatus()).json(exception.getResponse());
    }
    this.logger.error(exception?.stack ?? String(exception));
    return res
      .status(HttpStatus.INTERNAL_SERVER_ERROR)
      .json({ statusCode: 500, message: 'Internal server error' });
  }
}
