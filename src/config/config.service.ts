import { inject, injectable } from 'inversify';
import { config, DotenvConfigOutput, DotenvParseOutput } from 'dotenv';
import { IConfigService } from './config.interface.ts';
import type { ILoggerService } from '../logger/logger.interface.ts';
import { InjectionKeys } from '../container/injection-keys.ts';

@injectable()
export default class ConfigService implements IConfigService {
	private readonly config!: DotenvParseOutput;

	constructor(@inject(InjectionKeys.LoggerService) private readonly logger: ILoggerService) {
		const result: DotenvConfigOutput = config();

		if (result.error) {
			this.logger.error('Не удалось прочитать файл .env или он отсутствует');
		} else {
			this.logger.info('Конфигурация .env загружена');
			this.config = result.parsed as DotenvParseOutput;
		}
	}

	public get<T extends string | number>(key: string): T {
		const value = this.config[key] as T;

		if (!value) {
			throw new Error(`Key ${key} not found in config file`);
		}

		return value;
	}
}
