import LoggerService from './logger/logger.service.ts';
import ConfigService from './config/config.service.ts';
import Application from './app.ts';

async function bootstrap() {
	const logger = new LoggerService();
	const config = new ConfigService(logger);

	const application = new Application(config, logger);

	await application.init();
}

await bootstrap();
