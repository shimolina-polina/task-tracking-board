import { Request, Response } from 'express';
import { BoardService } from '../services/BoardService';
import { CreateTaskRequest, MoveTaskRequest, CreateBoardRequest } from '../types';

export class BoardController {
  private boardService: BoardService;

  constructor() {
    this.boardService = new BoardService();
  }

  getUserBoards = (req: Request, res: Response): void => {
    try {
      const boards = this.boardService.getUserBoards();
      res.json({
        success: true,
        data: boards
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при получении досок'
      });
    }
  };

  getBoardById = (req: Request, res: Response): void => {
    try {
      const { boardId } = req.params;
      const board = this.boardService.getBoardById(boardId);

      if (!board) {
        res.status(404).json({
          success: false,
          error: 'Доска не найдена'
        });
        return;
      }

      res.json({
        success: true,
        data: board
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при получении доски'
      });
    }
  };

  createBoard = (req: Request, res: Response): void => {
    try {
      const boardData: CreateBoardRequest = req.body;
      
      if (!boardData.title) {
        res.status(400).json({
          success: false,
          error: 'Название доски обязательно'
        });
        return;
      }

      const board = this.boardService.createBoard(boardData);
      res.status(201).json({
        success: true,
        data: board
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при создании доски'
      });
    }
  };

  createTask = (req: Request, res: Response): void => {
    try {
      const taskData: CreateTaskRequest = req.body;

      if (!taskData.title || !taskData.boardId) {
        res.status(400).json({
          success: false,
          error: 'Название задачи и ID доски обязательны'
        });
        return;
      }

      const task = this.boardService.createTask(taskData);
      res.status(201).json({
        success: true,
        data: task
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message || 'Ошибка при создании задачи'
      });
    }
  };

  moveTask = (req: Request, res: Response): void => {
    try {
      const moveData: MoveTaskRequest = req.body;

      if (!moveData.taskId || !moveData.newStatus || moveData.newPosition === undefined) {
        res.status(400).json({
          success: false,
          error: 'ID задачи, новый статус и позиция обязательны'
        });
        return;
      }

      const task = this.boardService.moveTask(moveData);
      res.json({
        success: true,
        data: task
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        error: error.message || 'Ошибка при перемещении задачи'
      });
    }
  };

  deleteTask = (req: Request, res: Response): void => {
    try {
      const { taskId } = req.params;
      const success = this.boardService.deleteTask(taskId);

      if (!success) {
        res.status(404).json({
          success: false,
          error: 'Задача не найдена'
        });
        return;
      }

      res.json({
        success: true,
        message: 'Задача удалена'
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при удалении задачи'
      });
    }
  };
}