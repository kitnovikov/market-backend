import ExeptionFilter from '../exeption/exeption.filter.ts';

export const InjectionKeys = {
	LoggerService: Symbol.for('LoggerService'),
	ConfigService: Symbol.for('ConfigService'),
	ExeptionFilter: Symbol.for('ExeptionFilter'),
	UserController: Symbol.for('UserController'),
	Application: Symbol.for('Application'),
};
