import { CreateMoverDto } from './dtos/create-mover.dto';
import MagicMover, { IMagicMover } from '../models/magic-mover.model';
import { UpdateMoverDto } from './dtos/update-mover.dto';
import { HttpException } from '../common/classes/http-exception.class';
import { StatusCodes } from 'http-status-codes';
import MagicItem from '../models/magic-item.model';
import { QuestState } from '../common/enums/quest-state.enum';
import LogEntry from '../models/log-entry.model';
import { FindMoversQueryDto } from './dtos/find-movers-query.dto';
import { PaginateOptions, PaginateResult } from 'mongoose';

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
     * Updates the state of a Magic Mover based on the provided UpdateMoverDto.
     * @param {string} id - The ID of the Magic Mover to update.
     * @param {UpdateMoverDto} updateMoverDto - The data transfer object containing the new state for the Magic Mover.
     * @returns {Promise<IMagicMover>} - Returns a promise that resolves to the updated Magic Mover.
     * @throws {HttpException} - Throws an exception if the Magic Mover is not found, or if an invalid state transition is attempted.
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
            await this.loadItems(mover, updateMoverDto);
        } else if (updateMoverDto.questState === QuestState.OnMission) {
            await this.startMission(mover);
        } else if (updateMoverDto.questState === QuestState.Resting) {
            await this.restMover(mover);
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

    /**
     * Loads items onto a Magic Mover.
     * @param {IMagicMover} mover - The Magic Mover to load items onto.
     * @param {UpdateMoverDto} updateMoverDto - The data transfer object containing the items to load.
     * @returns {Promise<void>} - Returns a promise that resolves when the items have been loaded.
     * @throws {HttpException} - Throws an exception if the Magic Mover is on a mission, if any of the items are not found, if any of the items are already held, or if the total weight of the items exceeds the Magic Mover's weight limit.
     */
    private async loadItems(
        mover: IMagicMover,
        updateMoverDto: UpdateMoverDto
    ): Promise<void> {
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
    }

    /**
     * Starts a mission for a Magic Mover.
     * @param {IMagicMover} mover - The Magic Mover to start a mission for.
     * @returns {Promise<void>} - Returns a promise that resolves when the mission has started.
     * @throws {HttpException} - Throws an exception if the Magic Mover is not in the Loading state.
     */
    private async startMission(mover: IMagicMover): Promise<void> {
        if (mover.questState !== QuestState.Loading) {
            throw new HttpException(
                'Magic Mover must be on state loading before starting a new mission.',
                StatusCodes.CONFLICT
            );
        }
    }

    /**
     * Sets a Magic Mover to rest after a mission.
     * @param {IMagicMover} mover - The Magic Mover to set to rest.
     * @returns {Promise<void>} - Returns a promise that resolves when the Magic Mover has been set to rest.
     * @throws {HttpException} - Throws an exception if the Magic Mover is not on a mission.
     */
    private async restMover(mover: IMagicMover): Promise<void> {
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

    /**
     * Fetches a paginated list of movers from the database.
     *
     * @param {FindMoversQueryDto} findMoversQueryDto - Data Transfer Object containing the query parameters for fetching the movers.
     * @returns {Promise<PaginateResult<MagicMoverDocument>>} A promise that resolves to a `PaginateResult` object containing the paginated list of movers.
     */
    async findAll(
        findMoversQueryDto: FindMoversQueryDto
    ): Promise<PaginateResult<IMagicMover>> {
        const { limit, page, sortByCompletedMission, order } =
            findMoversQueryDto;

        const query = {};
        const options: PaginateOptions = {
            page: page,
            limit: limit,
            sort: sortByCompletedMission
                ? {
                      missionsCompleted: order,
                  }
                : { createdAt: order },
        };

        const movers = await MagicMover.paginate(query, options);
        return movers;
    }
}
