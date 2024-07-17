import { CreateMoverDto } from './dtos/create-mover.dto';
import MagicMover, { IMagicMover } from './magic-mover.model';
export class MagicMoverService {
    createMover(createMoverDto: CreateMoverDto): Promise<IMagicMover> {
        const mover = new MagicMover(createMoverDto);
        return mover.save();
    }
}
