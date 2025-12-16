import { BoardModel } from '../models/BoardModel';
import { Board, Task, CreateTaskRequest, MoveTaskRequest, CreateBoardRequest } from '../types';

export class BoardService {
  private boardModel: BoardModel;

  constructor() {
    this.boardModel = new BoardModel();
  }

  getUserBoards(): Board[] {
    return this.boardModel.getUserBoards();
  }

  getBoardById(boardId: string): Board | null {
    return this.boardModel.getBoardById(boardId) || null;
  }

  createBoard(boardData: CreateBoardRequest): Board {
    return this.boardModel.createBoard(boardData);
  }

  createTask(taskData: CreateTaskRequest): Task {
    return this.boardModel.createTask(taskData);
  }

  moveTask(moveData: MoveTaskRequest): Task {
    return this.boardModel.moveTask(moveData.taskId, moveData.newStatus, moveData.newPosition);
  }

  deleteTask(taskId: string): boolean {
    return this.boardModel.deleteTask(taskId);
  }
}