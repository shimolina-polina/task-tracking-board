import { Schema, model, Document, Types } from 'mongoose';
import { Priority } from '../../types';

export interface ITag {
  id: number;
  label: string;
}

export interface ITask extends Document {
  title: string;
  description: string;
  status: string;
  position: number;
  priority: string;
  assignee: string;
  tags: ITag[];
  boardId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBoard extends Document {
  title: string;
  description: string;
  userId: string;
  tasks: Types.Array<ITask>;
  createdAt: Date;
  updatedAt: Date;
}

const TagSchema = new Schema({
  id: { type: Number, required: true },
  label: { type: String, required: true }
});

const TaskSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['BACKLOG', 'TODO', 'IN_PROGRESS', 'TESTING', 'PRODUCTION'],
    default: 'BACKLOG'
  },
  position: { type: Number, default: 0 },
  priority: {
    type: String,
    enum: Object.values(Priority),
    default: Priority.MEDIUM
  },
  assignee: { type: String, required: true },
  tags: [TagSchema],
  boardId: { type: Schema.Types.ObjectId, ref: 'Board', required: true }
}, {
  timestamps: true
});

const BoardSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  userId: { type: String, required: true },
  tasks: [TaskSchema]
}, {
  timestamps: true
});

BoardSchema.index({ userId: 1 });
BoardSchema.index({ 'tasks.status': 1 });
BoardSchema.index({ 'tasks.priority': 1 });
TaskSchema.index({ boardId: 1, status: 1 });

export const Board = model<IBoard>('Board', BoardSchema);
export const Task = model<ITask>('Task', TaskSchema);
