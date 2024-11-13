import mongoose, { Document, Schema } from 'mongoose';
import { IMagicMover } from './magic-mover.model';

export interface IMagicItem extends Document {
  name: string;
  weight: number;
  moverId?: IMagicMover['_id'];
}

const MagicItemSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    weight: { type: Number, required: true },
    moverId: { type: Schema.Types.ObjectId, ref: 'MagicMover', nullable: true },
  },
  { timestamps: true }
);

const MagicItem = mongoose.model<IMagicItem>('MagicItem', MagicItemSchema);

export default MagicItem;
