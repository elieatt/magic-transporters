import { Router } from 'express';
import { injectable } from 'tsyringe';
import { MagicMoverRouter } from './magic-mover/magic-mover.router';

@injectable()
export class AppRouter {
    router: Router;

    constructor(private readonly moverRouter: MagicMoverRouter) {
        this.router = Router();
        this.routes();
    }

    private routes() {
        this.router.use('/magic-movers', this.moverRouter.router);
    }
}
