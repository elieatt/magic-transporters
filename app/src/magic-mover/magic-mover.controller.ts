import { injectable } from 'tsyringe';
import { MagicMoverService } from './magic-mover.service';
import { NextFunction, Request, Response } from 'express';
import { CreateMoverDto } from './dtos/create-mover.dto';
import { UpdateMoverDto } from './dtos/update-mover.dto';

@injectable()
export class MagicMoverController {
  constructor(private readonly service: MagicMoverService) {}

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const mover = await this.service.createMover(req.body as CreateMoverDto);
      return res.status(201).json(mover);
    } catch (e) {
      next(e);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const mover = await this.service.updateMover(
        req.params.id,
        req.body as UpdateMoverDto
      );
      return res.status(200).json(mover);
    } catch (e) {
      next(e);
    }
  }
}
