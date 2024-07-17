import { injectable } from 'tsyringe';
import { MagicItemService } from './magic-item.service';
import { NextFunction, Request, Response } from 'express';
import { CreateItemDto } from './dtos/create-item.dto';

@injectable()
export class MagicItemController {
  constructor(private readonly service: MagicItemService) {}

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const item = await this.service.createItem(req.body as CreateItemDto);
      return res.status(201).json(item);
    } catch (e) {
      next(e);
    }
  }
}
