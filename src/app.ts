import type { IConfigService } from './config/config.interface.ts';
import type { ILoggerService } from './logger/logger.interface.ts';
import express, { Express } from 'express';
import UserController from './modules/auth/controllers/user.controller.ts';
import { container } from './container/container.ts';
import { InjectionKeys } from './container/injection-keys.ts';
import { inject } from 'inversify';
import ExeptionFilter from './exeption/exeption.filter.ts';

export default class Application {
	private readonly port: number;
	private readonly application: Express;

	constructor(
		@inject(InjectionKeys.LoggerService) private readonly config: IConfigService,
		@inject(InjectionKeys.LoggerService) private readonly logger: ILoggerService,
	) {
		this.port = this.config.get('PORT');

		this.application = express();
	}

	private bindRoutes(): void {
		const userController = container.get<UserController>(InjectionKeys.UserController);

		this.application.use('/api/auth', userController.router);
	}

	private bindExeptionFilter(): void {
		const exeptionFilter = container.get<ExeptionFilter>(InjectionKeys.ExeptionFilter);
		this.application.use(exeptionFilter.handle.bind(exeptionFilter));
	}

	async init(): Promise<void> {
		this.bindRoutes();
		this.bindExeptionFilter();

		await new Promise<void>((resolve, reject) => {
			this.application.listen(this.port, (error?: Error) => {
				if (error) {
					this.logger.error(`Не удалось запустить сервер: ${error.message}`);
					reject(error);
					return;
				}

				this.logger.info(`Сервер запущен: http://localhost:${this.port}`);
				resolve();
			});
		});
	}
}
