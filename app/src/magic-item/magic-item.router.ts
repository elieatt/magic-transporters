import { Router } from 'express';
import { injectable } from 'tsyringe';

import { MagicItemController } from './magic-item.controller';
import { CreateItemDto } from './dtos/create-item.dto';
import { validateRequest } from '../common/middlewares/vaildate-request.middleware';

@injectable()
export class MagicItemRouter {
    router: Router;

    constructor(private readonly controller: MagicItemController) {
        this.router = Router();
        this.routes();
    }

    private routes() {
        this.router.post(
            '/',
            validateRequest(CreateItemDto, 'body'),
            this.controller.create.bind(this.controller)
        );
    }
}
