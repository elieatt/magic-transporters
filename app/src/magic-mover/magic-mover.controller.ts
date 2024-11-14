import { injectable } from 'tsyringe';
import { MagicMoverService } from './magic-mover.service';
import { NextFunction, Request, Response } from 'express';
import { CreateMoverDto } from './dtos/create-mover.dto';
import { UpdateMoverDto } from './dtos/update-mover.dto';
import { FindMoversQueryDto } from './dtos/find-movers-query.dto';
import { MagicMoverDto } from './dtos/magic-mover.dto';
import { MoversPaginationDto } from './dtos/movers-pagintaion.dto';
import { serializeData } from '../common/utils/serialize.util';

@injectable()
export class MagicMoverController {
	constructor(private readonly service: MagicMoverService) {}

	async create(req: Request, res: Response, next: NextFunction) {
		try {
			const mover = await this.service.createMover(req.body as CreateMoverDto);
			return res.status(201).json(serializeData(MagicMoverDto, mover));
		} catch (e) {
			next(e);
		}
	}

	async findAll(req: Request, res: Response, next: NextFunction) {
		try {
			const paginatedMovers = await this.service.findAll(
				req.query as unknown as FindMoversQueryDto
			);
			return res
				.status(200)
				.json(serializeData(MoversPaginationDto, paginatedMovers));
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
			return res.status(200).json(serializeData(MagicMoverDto, mover));
		} catch (e) {
			next(e);
		}
	}
}
