import { Router } from 'express';
import { injectable } from 'tsyringe';
import { MagicMoverController } from './magic-mover.controller';
import { CreateMoverDto } from './dtos/create-mover.dto';
import { UpdateMoverDto } from './dtos/update-mover.dto';

import { validateIdParam } from '../common/middlewares/validate-id-param.validator';
import { validateRequest } from '../common/middlewares/vaildate-request.middleware';
import { FindMoversQueryDto } from './dtos/find-movers-query.dto';
@injectable()
export class MagicMoverRouter {
    router: Router;

    constructor(private readonly controller: MagicMoverController) {
        this.router = Router();
        this.routes();
    }

    private routes() {
        this.router.post(
            '/',
            validateRequest(CreateMoverDto, 'body'),
            this.controller.create.bind(this.controller)
        );

        this.router.get(
            '/',
            validateRequest(FindMoversQueryDto, 'query'),
            this.controller.findAll.bind(this.controller)
        );

        this.router.patch(
            '/:id',
            validateIdParam('id'),
            validateRequest(UpdateMoverDto, 'body'),
            this.controller.update.bind(this.controller)
        );
    }
}
