export default class HttpError extends Error {
	readonly statusCode: number;
	readonly context?: string | null;

	constructor(statusCode: number, message: string, context?: string) {
		super(message);
		this.statusCode = statusCode;
		this.message = message;
		this.context = context || null;
	}
}
