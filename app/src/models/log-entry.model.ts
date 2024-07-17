import mongoose, { Document, Schema } from 'mongoose';

export interface ILogEntry extends Document {
  magicMover: mongoose.Types.ObjectId;
  newState: string;
  timestamp: Date;
}

const LogEntrySchema: Schema = new Schema({
  magicMover: {
    type: mongoose.Types.ObjectId,
    required: true,
    ref: 'MagicMover',
  },
  newState: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
});

const LogEntry = mongoose.model<ILogEntry>('LogEntry', LogEntrySchema);

export default LogEntry;
