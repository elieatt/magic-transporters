import mongoose, { Document, Schema, Types } from 'mongoose';
import { QuestState } from '../common/enums/quest-state.enum';
import {
  getMoverByIdPipelineStage,
  getMoversPipelineStage,
} from '../magic-mover/aggregations/magicMoverAggregations';
import { Pagination } from '../common/types/pagination.type';

export interface IMagicMover extends Document {
  _id: Types.ObjectId;
  weightLimit: number;
  questState: QuestState;
  totalCarriedWeight: number;
  missionsCompleted: number;
}

const MagicMoverSchema: Schema = new Schema(
  {
    weightLimit: { type: Number, required: true },
    questState: {
      type: String,
      required: true,
      enum: QuestState,
      default: QuestState.Resting,
    },
  },
  { timestamps: true }
);

const MagicMover = mongoose.model<IMagicMover>('MagicMover', MagicMoverSchema);
export default MagicMover;

/**
 * Fetches a specific MagicMover document by its ID using aggregation pipeline stages.
 *
 * @param {string} id - The ID of the MagicMover to retrieve.
 * @returns {Promise<IMagicMover | null>} - A promise that resolves to the MagicMover document if found, or null if not found.
 */
export const getMoverById = async (id: string) => {
  const movers = await MagicMover.aggregate(
    getMoverByIdPipelineStage(new Types.ObjectId(id))
  );

  return movers.length ? (movers[0] as IMagicMover) : null;
};

/**
 * Retrieves a paginated list of MagicMover documents with sorting options.
 *
 * @param {number} page - The current page number.
 * @param {number} limit - The maximum number of documents per page.
 * @param {'createdAt' | 'missionsCompleted'} sortByField - The field to sort by.
 * @param {'asc' | 'desc'} sortOrder - The order of sorting (ascending or descending).
 * @returns {Promise<Pagination<IMagicMover>>} - A promise that resolves to a pagination object containing the MagicMover documents and metadata.
 */
export const getMoversWithPagination = async (
  page: number,
  limit: number,
  sortByField: 'createdAt' | 'missionsCompleted',
  sortOrder: 'asc' | 'desc'
) => {
  const skip = (page - 1) * limit;

  const totalCount = await MagicMover.countDocuments();

  const totalPages = Math.ceil(totalCount / limit);

  const movers = (await MagicMover.aggregate([
    ...getMoversPipelineStage(sortByField, sortOrder),
    { $skip: skip },
    { $limit: limit },
  ])) as IMagicMover[];

  return {
    meta: {
      totalCount,
      totalPages,
      currentPage: page,
      limit,
    },
    docs: movers,
  } as Pagination<IMagicMover>;
};
