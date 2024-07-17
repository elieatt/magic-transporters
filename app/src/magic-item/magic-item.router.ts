import { Router } from 'express';
import { injectable } from 'tsyringe';

import { MagicItemController } from './magic-item.controller';
import { CreateItemDto } from './dtos/create-item.dto';
import { validatorMiddleware } from '../common/middlewares/validator.middleware';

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
      validatorMiddleware(CreateItemDto),
      this.controller.create.bind(this.controller)
    );
  }
}
