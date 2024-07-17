import mongoose, { Document, Schema } from 'mongoose';
import { IMagicItem } from './magic-item.model';
import { QuestState } from '../common/enums/quest-state.enum';
import paginate from 'mongoose-paginate-v2';

export interface IMagicMover extends Document {
  weightLimit: number;
  questState: QuestState;
  missionsCompleted: number;
  items: IMagicItem['_id'][];
  totalItemsWeight: number;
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
    missionsCompleted: { type: Number, required: true, default: 0 },
    items: [{ type: Schema.Types.ObjectId, ref: 'MagicItem' }],
    totalItemsWeight: { type: Number, default: 0 },
  },
  { timestamps: true }
);

MagicMoverSchema.plugin(paginate);

const MagicMover = mongoose.model<
  IMagicMover,
  mongoose.PaginateModel<IMagicMover>
>('MagicMover', MagicMoverSchema);

export default MagicMover;
