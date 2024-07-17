import { Router } from 'express';
import { injectable } from 'tsyringe';
import { MagicMoverController } from './magic-mover.controller';
import { validationMiddleware } from '../common/middlewares/validation.middleware';
import { CreateMoverDto } from './dtos/create-mover.dto';
import { UpdateMoverDto } from './dtos/update-mover.dto';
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
      validationMiddleware(CreateMoverDto),
      this.controller.create.bind(this.controller)
    );

    this.router.patch(
      '/:id',
      validationMiddleware(UpdateMoverDto),
      this.controller.update.bind(this.controller)
    );
  }
}
