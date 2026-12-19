import { NextFunction, Request, Response } from 'express';
import type { ILoggerService } from '../../../logger/logger.interface.ts';
import BaseController from '../../../common/base.controller.ts';
import { inject, injectable } from 'inversify';
import { InjectionKeys } from '../../../container/injection-keys.ts';
import HttpError from '../../../errors/http.error.ts';
import UserRegisterDto from "../dto/user.register.dto.ts";

@injectable()
export default class UserController extends BaseController {
	constructor(@inject(InjectionKeys.LoggerService) logger: ILoggerService) {
		super(logger);

		this.addRoute({ method: 'post', path: '/register', handler: this.register.bind(this) });
		this.addRoute({ method: 'post', path: '/login', handler: this.login.bind(this) });
	}

	async login(req: Request, res: Response, next: NextFunction): Promise<void> {
		this.send(res, 200, { success: true });
	}

	async register(req: Request<{}, {}, UserRegisterDto>, res: Response, next: NextFunction): Promise<void> {
		// this.send(res, 201, { success: true });
		throw new HttpError(502, 'error');
	}
}
