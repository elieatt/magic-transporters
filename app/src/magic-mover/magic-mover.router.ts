import { Router } from 'express';
import { injectable } from 'tsyringe';
import { MagicMoverController } from './magic-mover.controller';
import { CreateMoverDto } from './dtos/create-mover.dto';
import { UpdateMoverDto } from './dtos/update-mover.dto';
import { validatorMiddleware } from '../common/middlewares/validator.middleware';
import { mongoIdParamValidator } from '../common/middlewares/mongo-id-validator.middleware';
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
      validatorMiddleware(CreateMoverDto),
      this.controller.create.bind(this.controller)
    );

    this.router.patch(
      '/:id',
      mongoIdParamValidator('id'),
      validatorMiddleware(UpdateMoverDto),
      this.controller.update.bind(this.controller)
    );
  }
}
