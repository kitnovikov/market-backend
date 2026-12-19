import { ILoggerService, LogLevelsType } from './logger.interface.ts';
import { ILogObj, Logger } from 'tslog';
import { injectable } from 'inversify';

@injectable()
export default class LoggerService implements ILoggerService {
	private readonly _logger: Logger<ILogObj>;

	constructor() {
		this._logger = new Logger({
			type: 'pretty',
			pretty: {
				template: '{{dateIsoStr}}\t{{logLevelName}} {{name}}\t',
				errorTemplate: '\n{{errorName}} {{errorMessage}}\nstack:\n{{errorStack}}',
				errorStackTemplate: '{{fileName}}\t{{method}}\n\t{{filePathWithLine}}',
				style: true,
				timeZone: 'UTC',
			},
		});
	}

	public info(message: string): void {
		this.log('info', message);
	}

	public error(message: string): void {
		this.log('error', message);
	}

	private log(level: LogLevelsType, message: string): void {
		this._logger[level](message);
	}
}
