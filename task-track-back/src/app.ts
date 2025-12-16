import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import boardsRouter from './routes/boards';
import { connectDB } from './config/database';

class App {
  public app: express.Application;

  constructor() {
    this.app = express();
    this.initializeDatabase();
    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeErrorHandling();
  }

  private async initializeDatabase(): Promise<void> {
    try {
      await connectDB();
      console.log('✅ MongoDB подключена успешно');
    } catch (error) {
      console.error('❌ Ошибка подключения к MongoDB:', error);
      process.exit(1);
    }
  }

  private initializeMiddlewares(): void {
    this.app.use(helmet());
    this.app.use(cors());
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
    
    // Логирование запросов
    this.app.use((req, res, next) => {
      console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });
  }

  private initializeRoutes(): void {
    this.app.use('/api/boards', boardsRouter);

    // Health check с проверкой БД
    this.app.get('/health', async (req, res) => {
      try {
        const mongoose = require('mongoose');
        const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';
        
        res.json({ 
          status: 'OK', 
          timestamp: new Date().toISOString(),
          database: dbStatus,
          uptime: process.uptime()
        });
      } catch (error: unknown) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';

        res.status(500).json({
          status: 'ERROR',
          timestamp: new Date().toISOString(),
          database: 'disconnected',
          error: errorMessage
        });
      }
    });

    // Root endpoint
    this.app.get('/', (req, res) => {
      res.json({
        message: 'Kanban Board API',
        version: '1.0.0',
        endpoints: {
          boards: '/api/boards',
          health: '/health'
        }
      });
    });
  }

  private initializeErrorHandling(): void {
    // 404 handler
    this.app.use('*', (req, res) => {
      res.status(404).json({
        success: false,
        error: 'Маршрут не найден',
        path: req.originalUrl
      });
    });

    // Global error handler
    this.app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
      console.error('Global error handler:', error);
      
      // MongoDB ошибки
      if (error.name === 'CastError') {
        return res.status(400).json({
          success: false,
          error: 'Неверный формат ID'
        });
      }

      if (error.name === 'ValidationError') {
        return res.status(400).json({
          success: false,
          error: 'Ошибка валидации данных',
          details: error.errors
        });
      }

      // Duplicate key error
      if (error.code === 11000) {
        return res.status(400).json({
          success: false,
          error: 'Дубликат данных'
        });
      }

      res.status(error.status || 500).json({
        success: false,
        error: error.message || 'Внутренняя ошибка сервера'
      });
    });
  }

  public start(port: number): void {
    this.app.listen(port, () => {
      console.log(`🚀 Сервер запущен на порту ${port}`);
      console.log(`📊 API доступно по http://localhost:${port}/api`);
      console.log(`❤️  Health check: http://localhost:${port}/health`);
      console.log(`🏠 Главная страница: http://localhost:${port}/`);
    });
  }

  public getApp(): express.Application {
    return this.app;
  }
}

export default App;