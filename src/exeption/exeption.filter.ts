import { inject, injectable } from 'inversify';
import { InjectionKeys } from '../container/injection-keys.ts';
import LoggerService from '../logger/logger.service.ts';
import HttpError from '../errors/http.error.ts';
import { NextFunction, Request, Response } from 'express';

@injectable()
export default class ExeptionFilter {
	constructor(@inject(InjectionKeys.LoggerService) private readonly logger: LoggerService) {}

	handle<T extends Error | HttpError>(
		error: T,
		req: Request,
		res: Response,
		next: NextFunction,
	): void {
		if (error instanceof HttpError) {
			res.type('application/json').status(error.statusCode).send({ message: error.message });
		}

		res
			.type('application/json')
			.status(500)
			.send({ message: 'Ошибка в работе сервиса. Мы уже занимаемся его починкой' });
	}
}
