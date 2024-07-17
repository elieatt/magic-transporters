import { CreateMoverDto } from './dtos/create-mover.dto';
import MagicMover, { IMagicMover } from '../models/magic-mover.model';
import { UpdateMoverDto } from './dtos/update-mover.dto';
import { HttpException } from '../common/classes/http-exception.class';
import { StatusCodes } from 'http-status-codes';
import MagicItem from '../models/magic-item.model';
import { QuestState } from '../common/enums/quest-state.enum';
import LogEntry from '../models/log-entry.model';

/**
 * Service class for handling operations related to Magic Movers.
 * @class
 */
export class MagicMoverService {
  /**
   * Creates a new Magic Mover and saves it to the database.
   * @param {CreateMoverDto} createMoverDto - Data Transfer Object containing the details of the Magic Mover to be created.
   * @returns {Promise<IMagicMover>} - Promise that resolves to the created Magic Mover document.
   */
  createMover(createMoverDto: CreateMoverDto): Promise<IMagicMover> {
    const mover = new MagicMover(createMoverDto);
    return mover.save();
  }

  /**
   * Updates a Magic Mover and saves the changes to the database.
   * @param {number} id - The ID of the Magic Mover to be updated.
   * @param {UpdateMoverDto} updateMoverDto - Data Transfer Object containing the new quest state and items of the Magic Mover.
   * @returns {Promise<IMagicMover>} - Promise that resolves to the updated Magic Mover document.
   * @throws {HttpException} - If no Magic Mover with the given ID is found, or not all items to be loaded were not found or isHeld,or if the total weight of the items exceeds the Magic Mover's weight limit, or if the Magic Mover is not in the correct state for the requested operation.
   */
  async updateMover(
    id: string,
    updateMoverDto: UpdateMoverDto
  ): Promise<IMagicMover> {
    const mover = await MagicMover.findById(id);

    if (!mover) {
      throw new HttpException(
        `No Magic Mover found with the provided ID: ${id}. Please ensure the ID is correct.`,
        StatusCodes.NOT_FOUND
      );
    }

    if (updateMoverDto.questState === QuestState.Loading) {
      let totalWeight = mover.totalItemsWeight;

      if (mover.questState === QuestState.OnMission) {
        throw new HttpException(
          'Cannot load items. The Magic Mover cannot load items when its is on a mission.',
          StatusCodes.CONFLICT
        );
      }

      const items = await MagicItem.find({
        _id: { $in: updateMoverDto.items },
      });

      if (items.length !== updateMoverDto.items.length) {
        throw new HttpException(
          'One or more Magic Items were not found. Please ensure all item IDs are correct.',
          StatusCodes.NOT_FOUND
        );
      }

      for (const item of items) {
        if (item.isHeld) {
          throw new HttpException(
            `Cannot load item with id${item.id}, item is already being held by a mover.`,
            StatusCodes.CONFLICT
          );
        }

        totalWeight += item.weight;
        await MagicItem.updateMany(
          { _id: { $in: updateMoverDto.items } },
          { $set: { isHeld: true } }
        );
      }

      if (totalWeight > mover.weightLimit) {
        throw new HttpException(
          `Cannot load items ,the total weight of the items exceeds the Magic Mover's weight limit of ${mover.weightLimit}.`,
          StatusCodes.UNPROCESSABLE_ENTITY
        );
      }

      mover.items.push(...updateMoverDto.items);
      mover.totalItemsWeight = totalWeight;
    } else if (updateMoverDto.questState === QuestState.OnMission) {
      if (mover.questState !== QuestState.Loading) {
        throw new HttpException(
          'Magic Mover must be on state loading before starting a new mission.',
          StatusCodes.CONFLICT
        );
      }
    } else if (updateMoverDto.questState === QuestState.Resting) {
      if (mover.questState !== QuestState.OnMission) {
        throw new HttpException(
          'Magic Mover must be on a mission before it can be set to rest.',
          StatusCodes.CONFLICT
        );
      }

      await MagicItem.updateMany(
        { _id: { $in: mover.items } },
        { $set: { isHeld: false } }
      );

      mover.missionsCompleted++;
      mover.totalItemsWeight = 0;
      mover.items = [];
    }
    const stateChanged = mover.questState !== updateMoverDto.questState;
    mover.questState = updateMoverDto.questState;
    await mover.save();

    if (stateChanged) {
      // Create a DB log of this activity
      const logEntry = new LogEntry({
        magicMover: mover._id,
        newState: updateMoverDto.questState,
      });

      await logEntry.save();
    }

    return mover;
  }
}
