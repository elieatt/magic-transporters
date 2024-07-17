import { Router } from 'express';
import { injectable } from 'tsyringe';
import { MagicMoverRouter } from './magic-mover/magic-mover.router';
import { MagicItemRouter } from './magic-item/magic-item.router';

@injectable()
export class AppRouter {
  router: Router;

  constructor(
    private readonly moverRouter: MagicMoverRouter,
    private readonly itemRouter: MagicItemRouter
  ) {
    this.router = Router();
    this.routes();
  }

  private routes() {
    this.router.use('/magic-movers', this.moverRouter.router);

    this.router.use('/magic-items', this.moverRouter.router);
  }
}
