import { Board, Task, IBoard, ITask } from '../mongo/models/Board';
import { CreateTaskRequest, CreateBoardRequest, TaskStatus, Priority } from '../types';

export class BoardModel {
  private currentUserId: string = 'user-1'; // Пока один пользователь

  constructor() {
    this.initializeSampleData();
  }

  private async initializeSampleData(): Promise<void> {
    try {
      const existingBoard = await Board.findOne({ userId: this.currentUserId });
      
      if (!existingBoard) {
        const sampleBoard = new Board({
          title: 'Проект разработки',
          description: 'Доска для управления задачами разработки',
          userId: this.currentUserId,
          tasks: [
            {
              title: 'Создать API',
              description: 'Разработать бэкенд API для управления задачами',
              status: TaskStatus.PRODUCTION,
              position: 0,
              priority: Priority.LOW,
              assignee: "Дарья",
              tags: [{ id: 1, label: "BE" }]
            },
            {
              title: 'Настроить базу данных',
              description: 'Добавить подключение к реальной БД',
              status: TaskStatus.BACKLOG,
              position: 1,
              priority: Priority.LOW,
              assignee: "Василиса",
              tags: []
            },
            {
              title: 'Добавить аутентификацию',
              description: 'Реализовать систему аутентификации пользователей',
              status: TaskStatus.BACKLOG,
              position: 2,
              priority: Priority.LOW,
              assignee: "Полина",
              tags: []
            }
          ]
        });

        await sampleBoard.save();
        console.log('Sample data initialized');
      }
    } catch (error) {
      console.error('Error initializing sample data:', error);
    }
  }

  async getUserBoards(): Promise<IBoard[]> {
    return await Board.find({ userId: this.currentUserId })
      .sort({ createdAt: -1 })
      .exec();
  }

  async getBoardById(boardId: string): Promise<IBoard | null> {
    return await Board.findOne({ 
      _id: boardId, 
      userId: this.currentUserId 
    }).exec();
  }

  async createBoard(boardData: CreateBoardRequest): Promise<IBoard> {
    const board = new Board({
      ...boardData,
      userId: this.currentUserId,
      tasks: []
    });

    return await board.save();
  }

async createTask(taskData: CreateTaskRequest): Promise<ITask> {
    const board = await this.getBoardById(taskData.boardId);
    if (!board) {
      throw new Error('Доска не найдена');
    }

    // Находим максимальную позицию в статусе BACKLOG
    const backlogTasks = board.tasks.filter(task => task.status === TaskStatus.BACKLOG);
    const maxPosition = backlogTasks.length > 0 
      ? Math.max(...backlogTasks.map(task => task.position))
      : -1;

    const newTask = {
      ...taskData,
      status: TaskStatus.BACKLOG,
      position: maxPosition + 1,
      priority: taskData.priority || Priority.MEDIUM,
      assignee: taskData.assignee || 'Не назначен'
    };

    board.tasks.push(newTask as any);
    await board.save();

    // Возвращаем последнюю добавленную задачу
    return board.tasks[board.tasks.length - 1];
  }

  async moveTask(taskId: string, newStatus: TaskStatus, newPosition: number): Promise<ITask> {
    const board = await Board.findOne({ 
      'tasks._id': taskId, 
      userId: this.currentUserId 
    });

    if (!board) {
      throw new Error('Задача не найдена');
    }

    const task = board.tasks.find(t => t._id?.toString() === taskId);
    if (!task) {
      throw new Error('Задача не найдена');
    }

    const oldStatus = task.status;
    const oldPosition = task.position;

    // Если статус изменился, обновляем позиции в старом статусе
    if (oldStatus !== newStatus) {
      board.tasks
        .filter(t => t.status === oldStatus && t.position > oldPosition)
        .forEach(t => t.position--);
    }

    // Обновляем позиции в новом статусе
    board.tasks
      .filter(t => t.status === newStatus && t.position >= newPosition)
      .forEach(t => t.position++);

    // Обновляем задачу
    task.status = newStatus;
    task.position = newPosition;
    task.updatedAt = new Date();

    await board.save();
    return task;
  }

  async deleteTask(taskId: string): Promise<boolean> {
    const board = await Board.findOne({ 
      'tasks._id': taskId, 
      userId: this.currentUserId 
    });

    if (!board) {
      return false;
    }

    const task = board.tasks.find(t => t._id?.toString() === taskId);
    if (!task) {
      return false;
    }

    // Обновляем позиции остальных задач в этом статусе
    board.tasks
      .filter(t => t.status === task.status && t.position > task.position)
      .forEach(t => t.position--);

    // Удаляем задачу
    board.tasks.pull(taskId);
    await board.save();

    return true;
  }
}