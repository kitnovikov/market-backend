import { Response, Router } from 'express';
import { IRoute } from './route.interface.ts';
import type { ILoggerService } from '../logger/logger.interface.ts';
import { injectable } from 'inversify';

@injectable()
export default abstract class BaseController {
	private readonly logger: ILoggerService;
	private readonly _router: Router = Router();

	constructor(logger: ILoggerService) {
		this.logger = logger;
	}

	get router(): Router {
		return this._router;
	}

	protected send<T>(res: Response, code: number, message: T): void {
		this.logger.info(`[${res.req.method}] ${res.req.url} ${code}`);
		res.type('application/json').status(code).send(message);
	}

	protected addRoute(route: IRoute) {
		const { method, path, handler } = route;

		this._router[method](path, handler);
		this.logger.info(`Инициализация маршрута [${method.toUpperCase()}] ${path}`);
	}
}
