import { Container } from 'inversify';
import { InjectionKeys } from './injection-keys.ts';
import LoggerService from '../logger/logger.service.ts';
import ConfigService from '../config/config.service.ts';
import UserController from '../modules/auth/controllers/user.controller.ts';
import ExeptionFilter from '../exeption/exeption.filter.ts';

const container = new Container();

// Common
container.bind(InjectionKeys.LoggerService).to(LoggerService).inSingletonScope();
container.bind(InjectionKeys.ConfigService).to(ConfigService).inSingletonScope();
container.bind(InjectionKeys.ExeptionFilter).to(ExeptionFilter).inSingletonScope();

// Auth
container.bind(InjectionKeys.UserController).to(UserController).inSingletonScope();

export { container };
