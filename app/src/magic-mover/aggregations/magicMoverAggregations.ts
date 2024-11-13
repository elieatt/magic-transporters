import { PipelineStage, Types } from 'mongoose';

/**
 * Generates the base aggregation pipeline for fetching movers along with their associated magic items weights sums and completed missions.
 *
 * @param {object | undefined} moverMatchCondition - The optional match condition for filtering movers in the pipeline.
 * @returns {PipelineStage[]} - The base aggregation pipeline for movers.
 */
export const getBaseAggregationPipeline = (
  moverMatchCondition: object | undefined
) => [
  { $match: moverMatchCondition ? moverMatchCondition : {} },
  {
    $lookup: {
      from: 'magicitems',
      localField: '_id',
      foreignField: 'moverId',
      as: 'magicItems',
    },
  },
  {
    $addFields: {
      totalCarriedWeight: { $sum: '$magicItems.weight' },
    },
  },
  {
    $lookup: {
      from: 'logentries',
      let: { moverId: '$_id' },
      pipeline: [
        {
          $match: {
            $expr: {
              $and: [
                { $eq: ['$magicMover', '$$moverId'] },
                { $eq: ['$state', 'resting'] },
              ],
            },
          },
        },
      ],
      as: 'logEntries',
    },
  },
  {
    $addFields: {
      missionsCompleted: { $size: '$logEntries' },
    },
  },
  { $unset: ['logEntries', 'magicItems'] },
];

/**
 * Builds an aggregation pipeline for fetching a specific mover by ID with their associated data.
 *
 * @param {Types.ObjectId} moverId - The ID of the mover to fetch.
 * @returns {PipelineStage[]} - The aggregation pipeline tailored to retrieve a specific mover by ID.
 */
export const getMoverByIdPipelineStage = (moverId: Types.ObjectId) => {
  const pipeline = getBaseAggregationPipeline({ _id: moverId });
  return pipeline as PipelineStage[];
};

/**
 * Builds an aggregation pipeline for retrieving many movers, sorted by a specified field and order.
 *
 * @param {'createdAt' | 'missionsCompleted'} [sortField='missionsCompleted'] - The field by which to sort movers.
 * @param {'asc' | 'desc'} [sortOrder='desc'] - The order in which to sort movers (ascending or descending).
 * @returns {PipelineStage[]} - The aggregation pipeline for retrieving movers with sorting applied.
 */
export const getMoversPipelineStage = (
  sortField: 'createdAt' | 'missionsCompleted' = 'missionsCompleted',
  sortOrder: 'asc' | 'desc' = 'desc'
) => {
  const pipeline = [
    ...getBaseAggregationPipeline(undefined),
    {
      $sort:
        sortField === 'missionsCompleted'
          ? { missionsCompleted: sortOrder === 'asc' ? 1 : -1 }
          : { createdAt: sortOrder === 'asc' ? 1 : -1 },
    },
  ];

  return pipeline as PipelineStage[];
};
