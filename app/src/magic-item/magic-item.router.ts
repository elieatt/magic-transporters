import { Router } from 'express';
import { injectable } from 'tsyringe';

import { validationMiddleware } from '../common/middlewares/validation.middleware';
import { MagicItemController } from './magic-item.controller';
import { CreateItemDto } from './dtos/create-item.dto';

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
      validationMiddleware(CreateItemDto),
      this.controller.create.bind(this.controller)
    );
  }
}
