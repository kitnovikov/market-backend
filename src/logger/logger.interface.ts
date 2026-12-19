export const LOG_LEVELS = {
	info: 0,
	error: 1,
} as const;

export type LogLevelsType = keyof typeof LOG_LEVELS;

export interface ILoggerService {
	info: (message: string) => void;
	error: (message: string) => void;
}
