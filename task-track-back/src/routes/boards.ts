import { Router } from 'express';
import { BoardController } from '../controllers/BoardController';

const router = Router();
const boardController = new BoardController();

// Получить все доски пользователя
router.get('/', boardController.getUserBoards);

// Получить доску по ID
router.get('/:boardId', boardController.getBoardById);

// Создать новую доску
router.post('/', boardController.createBoard);

// Создать задачу
router.post('/tasks', boardController.createTask);

// Переместить задачу
router.patch('/tasks/move', boardController.moveTask);

// Удалить задачу
router.delete('/tasks/:taskId', boardController.deleteTask);

export default router;