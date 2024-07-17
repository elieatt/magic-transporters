import MagicItem, { IMagicItem } from '../models/magic-item.model';
import { CreateItemDto } from './dtos/create-item.dto';

export class MagicItemService {
  createItem(CreateItemDto: CreateItemDto): Promise<IMagicItem> {
    const item = new MagicItem(CreateItemDto);
    return item.save();
  }
}
